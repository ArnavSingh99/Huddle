package com.huddle.dao;

import java.sql.*;
import java.util.*;
import com.huddle.util.DBConnection;
import com.huddle.model.Interest;

public class InterestDAO {

    public static List<Interest> getAllInterests() {

        List<Interest> list = new ArrayList<>();

        try {
            Connection con = DBConnection.getConnection();

            String query = "SELECT * FROM interests";
            Statement st = con.createStatement();

            ResultSet rs = st.executeQuery(query);

            while (rs.next()) {
                Interest i = new Interest();

                i.setId(rs.getInt("id"));
                i.setName(rs.getString("name"));

                list.add(i);
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return list;
    }
}