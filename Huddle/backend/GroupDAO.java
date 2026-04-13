package com.huddle.dao;

import java.sql.*;
import java.util.*;
import com.huddle.util.DBConnection;
import com.huddle.model.Group;

public class GroupDAO {

    public static List<Group> getGroupsByInterest(int interestId) {

        List<Group> list = new ArrayList<>();

        try {
            Connection con = DBConnection.getConnection();

            String query = "SELECT * FROM groups WHERE interest_id=?";
            PreparedStatement ps = con.prepareStatement(query);

            ps.setInt(1, interestId);

            ResultSet rs = ps.executeQuery();

            while (rs.next()) {
                Group g = new Group();

                g.setId(rs.getInt("id"));
                g.setName(rs.getString("name"));

                list.add(g);
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return list;
    }
}