import 'dart:convert';
import 'package:http/http.dart' as http;

class ApiService {
  // TODO: Replace with your actual Cloudflare Worker URL
  static const String _baseUrl =
      'https://bloxorz-backend.earnplay12345.workers.dev';

  // 1. Register User (Auth)
  Future<String?> registerUser(String deviceId) async {
    try {
      final response = await http.post(
        Uri.parse('$_baseUrl/auth/init'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'device_id': deviceId}),
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return data['token'] as String;
      }
      return null;
    } catch (e) {
      print('Registration failed: $e');
      return null;
    }
  }

  // 2. Submit Score
  Future<bool> submitScore({
    required String userId,
    required int level,
    required int moves,
    int? timeMs,
  }) async {
    try {
      final response = await http.post(
        Uri.parse('$_baseUrl/score/submit'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'user_id': userId,
          'level': level,
          'moves': moves,
          'time_ms': timeMs ?? 0,
        }),
      );
      return response.statusCode == 200;
    } catch (e) {
      print('Score submission failed: $e');
      return false;
    }
  }

  // 3. Get Global Leaderboard
  Future<List<dynamic>?> getLeaderboard() async {
    try {
      final response = await http.get(Uri.parse('$_baseUrl/leaderboard'));
      if (response.statusCode == 200) {
        return jsonDecode(response.body) as List<dynamic>;
      }
      return null;
    } catch (e) {
      print('Failed to fetch leaderboard: $e');
      return null;
    }
  }
}
