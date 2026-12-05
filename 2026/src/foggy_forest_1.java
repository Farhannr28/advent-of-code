import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.List;

class FoggyForestPart1 {
    public static void main(String[] args) {
        try {
            List<String> lines = Files.readAllLines(Paths.get("input/day3.txt"));
            char[][] matrix = new char[lines.size()][];
            for (int i=0; i<lines.size(); i++){
                matrix[i] = lines.get(i).strip().toCharArray();
            }
            int row = lines.size();
            int col = lines.get(0).length();
            int ans = 0;
            for (int i=0; i<row; i++){
                for (int j=0; j<col; j++){
                    if (matrix[i][j] == '#'){
                        for (int k=1; Math.max(i,j)+k < row; k++){
                            if (matrix[i+k][j+k] == '#'){
                                if (matrix[i][j+k] == '#' && matrix[i+k][j] == '#'){
                                    ans++;
                                }
                            }
                        }
                    }
                }
            }
            System.out.println(ans);
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}