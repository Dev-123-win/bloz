import 'package:connectivity_plus/connectivity_plus.dart';
import 'package:logic_blox/data/database_helper.dart';
import 'package:logic_blox/services/auth_service.dart';
import 'package:logic_blox/services/api_service.dart';

class SyncService {
  final DatabaseHelper _db = DatabaseHelper();
  final AuthService _auth = AuthService();
  final ApiService _api = ApiService();

  Future<void> syncPendingData() async {
    // 1. Check Connectivity
    final connectivityResult = await Connectivity().checkConnectivity();
    if (connectivityResult == ConnectivityResult.none) {
      return;
    }

    // 2. Get Data
    final pending = await _db.getPendingSyncs();
    if (pending.isEmpty) return;

    final userId = await _auth.getUserId();

    // 3. Process Queue
    List<int> syncedIds = [];

    for (var item in pending) {
      try {
        final success = await _api.submitScore(
          userId: userId,
          level: item['level_id'] as int,
          moves: item['moves'] as int,
        );

        if (success) {
          syncedIds.add(item['id'] as int);
        }
      } catch (e) {
        print('Sync failed for item ${item['id']}: $e');
      }
    }

    // 4. Cleanup
    if (syncedIds.isNotEmpty) {
      await _db.clearSyncQueue(syncedIds);
    }
  }
}
