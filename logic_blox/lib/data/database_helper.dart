import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';

class DatabaseHelper {
  static final DatabaseHelper _instance = DatabaseHelper._internal();
  static Database? _database;

  factory DatabaseHelper() {
    return _instance;
  }

  DatabaseHelper._internal();

  Future<Database> get database async {
    if (_database != null) return _database!;
    _database = await _initDatabase();
    return _database!;
  }

  Future<Database> _initDatabase() async {
    final dbPath = await getDatabasesPath();
    final path = join(dbPath, 'bloxorz.db');

    return await openDatabase(path, version: 1, onCreate: _onCreate);
  }

  Future<void> _onCreate(Database db, int version) async {
    // Table to track completed levels
    await db.execute('''
      CREATE TABLE completed_levels (
        level_id INTEGER PRIMARY KEY,
        moves INTEGER,
        timestamp INTEGER
      )
    ''');

    // Table to queue scores for syncing to Cloudflare
    await db.execute('''
      CREATE TABLE sync_queue (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        level_id INTEGER,
        moves INTEGER,
        timestamp INTEGER
      )
    ''');
  }

  // --- CRUD Operations ---

  // Save progress (Offline First)
  Future<void> saveLevelComplete(int level, int moves) async {
    final db = await database;
    final timestamp = DateTime.now().millisecondsSinceEpoch;

    // 1. Update Local Best Score
    // Check if we already beat this level
    final List<Map<String, dynamic>> existing = await db.query(
      'completed_levels',
      where: 'level_id = ?',
      whereArgs: [level],
    );

    if (existing.isEmpty || (existing.first['moves'] as int) > moves) {
      // New Record!
      await db.insert('completed_levels', {
        'level_id': level,
        'moves': moves,
        'timestamp': timestamp,
      }, conflictAlgorithm: ConflictAlgorithm.replace);
    }

    // 2. Add to Sync Queue (Always sync new completions)
    await db.insert('sync_queue', {
      'level_id': level,
      'moves': moves,
      'timestamp': timestamp,
    });
  }

  // Get Sync Queue
  Future<List<Map<String, dynamic>>> getPendingSyncs() async {
    final db = await database;
    return await db.query('sync_queue');
  }

  // Clear Synced Items
  Future<void> clearSyncQueue(List<int> ids) async {
    final db = await database;
    await db.delete(
      'sync_queue',
      where: 'id IN (${List.filled(ids.length, '?').join(',')})',
      whereArgs: ids,
    );
  }

  // Check if level is unlocked (Previous level completed)
  Future<bool> isLevelUnlocked(int level) async {
    if (level == 1) return true;
    final db = await database;
    final result = await db.query(
      'completed_levels',
      where: 'level_id = ?',
      whereArgs: [level - 1],
    );
    return result.isNotEmpty;
  }

  // Get best move count for a level
  Future<int?> getBestMoves(int level) async {
    final db = await database;
    final result = await db.query(
      'completed_levels',
      columns: ['moves'],
      where: 'level_id = ?',
      whereArgs: [level],
    );
    if (result.isNotEmpty) {
      return result.first['moves'] as int;
    }
    return null;
  }
}
