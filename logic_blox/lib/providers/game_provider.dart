import 'package:flutter/material.dart';
import 'package:logic_blox/data/database_helper.dart';

class GameProvider extends ChangeNotifier {
  final DatabaseHelper _db = DatabaseHelper();

  int _currentLevel = 1;
  int _failCount = 0;
  bool _showAdButton = false;

  int get currentLevel => _currentLevel;
  int get failCount => _failCount;
  bool get showAdButton => _showAdButton;

  void onLevelFail(int level) {
    _failCount++;
    if (_failCount >= 3) {
      _showAdButton = true;
    }
    notifyListeners();
  }

  void resetFails() {
    _failCount = 0;
    _showAdButton = false;
    notifyListeners();
  }

  Future<void> completeLevel(int level, int moves) async {
    await _db.saveLevelComplete(level, moves);
    _failCount = 0;
    _showAdButton = false;
    notifyListeners();
  }
}
