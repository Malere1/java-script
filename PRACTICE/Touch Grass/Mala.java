public class RightAngle {
    public static void main(String[] args) {
        int rows = 5;

        // Outer loop for the number of rows
        for (int i = rows; i >= 1; i--) {
            
            // Inner loop to print stars in each row
            // It runs 'i' times for the current row
            for (int j = i; j >= 1; j++) {
                System.out.print("*");
            }
            
            // Move to the next line after finishing a row
            System.out.println();
        }
    }
}

