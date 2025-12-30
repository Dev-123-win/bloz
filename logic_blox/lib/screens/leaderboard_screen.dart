import 'package:flutter/material.dart';
import 'package:logic_blox/services/api_service.dart';

class LeaderboardScreen extends StatefulWidget {
  const LeaderboardScreen({super.key});

  @override
  State<LeaderboardScreen> createState() => _LeaderboardScreenState();
}

class _LeaderboardScreenState extends State<LeaderboardScreen> {
  final ApiService _api = ApiService();
  late Future<List<dynamic>?> _leaderboardFuture;

  @override
  void initState() {
    super.initState();
    _refresh();
  }

  void _refresh() {
    setState(() {
      _leaderboardFuture = _api.getLeaderboard();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF050505),
      appBar: AppBar(
        title: const Text(
          'GLOBAL RANKINGS',
          style: TextStyle(
            color: Color(0xFF00F2FF),
            fontWeight: FontWeight.bold,
            letterSpacing: 2,
          ),
        ),
        backgroundColor: Colors.transparent,
        elevation: 0,
        iconTheme: const IconThemeData(color: Color(0xFF00F2FF)),
        actions: [
          IconButton(onPressed: _refresh, icon: const Icon(Icons.refresh)),
        ],
      ),
      body: FutureBuilder<List<dynamic>?>(
        future: _leaderboardFuture,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(
              child: CircularProgressIndicator(color: Color(0xFF00F2FF)),
            );
          }

          if (snapshot.hasError || snapshot.data == null) {
            return const Center(
              child: Text(
                'Failed to load leaderboard',
                style: TextStyle(color: Colors.white),
              ),
            );
          }

          final list = snapshot.data!;
          if (list.isEmpty) {
            return const Center(
              child: Text(
                'No scores yet. Be the first!',
                style: TextStyle(color: Colors.white),
              ),
            );
          }

          return RefreshIndicator(
            onRefresh: () async => _refresh(),
            backgroundColor: Colors.black,
            color: const Color(0xFF00F2FF),
            child: ListView.separated(
              itemCount: list.length,
              separatorBuilder: (_, __) =>
                  Divider(color: Colors.white.withOpacity(0.1), indent: 70),
              itemBuilder: (context, index) {
                final user = list[index];
                final rank = index + 1;

                return ListTile(
                  leading: CircleAvatar(
                    backgroundColor: _getRankColor(rank).withOpacity(0.2),
                    child: Text(
                      '#$rank',
                      style: TextStyle(
                        color: _getRankColor(rank),
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                  title: Text(
                    user['user_id'].toString().substring(0, 8).toUpperCase(),
                    style: const TextStyle(
                      color: Colors.white,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  subtitle: Text(
                    '${user['levels_cleared']} Levels Cleared',
                    style: TextStyle(
                      color: Colors.white.withOpacity(0.6),
                      fontSize: 12,
                    ),
                  ),
                  trailing: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Text(
                        '${user['total_moves']} MOVES',
                        style: const TextStyle(
                          color: Color(0xFF00F2FF),
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      const Text(
                        'TOTAL',
                        style: TextStyle(color: Colors.grey, fontSize: 8),
                      ),
                    ],
                  ),
                );
              },
            ),
          );
        },
      ),
    );
  }

  Color _getRankColor(int rank) {
    if (rank == 1) return Colors.amber;
    if (rank == 2) return Colors.grey;
    if (rank == 3) return Colors.brown;
    return const Color(0xFF00F2FF);
  }
}
