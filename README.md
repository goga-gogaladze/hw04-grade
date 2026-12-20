grade.js prints a grade, a pass status and a short message for a score from 0 to 100. The passing score is 51.

Boundary tests
| Score | Expected grade | Expected program output |
| :---: | :---: | :---: |
| 0    | `Fail` | `Grade: Fail Status: not passed` `You have Failed!` |
| 50   |  `C`   | `Grade: C Status: not passed` `A lot to improve!` |
| 51   |  `B`   | `Grade: B Status: passed` `Some things need improvement!` |
| 91   |  `A`   | `Grade: A Status: passed` `Good Job!` |
| 100  |  `A+`  | `Grade: A+ Status: passed` `Impressive!` |
    
PS C:\Users\Goga Gogaladze\Desktop\10x\Lecture4> node grade.js
```text
Grade: Fail Status: not passed
You have Failed!
PS C:\Users\Goga Gogaladze\Desktop\10x\Lecture4> node grade.js
Grade: C Status: not passed
A lot to improve!
PS C:\Users\Goga Gogaladze\Desktop\10x\Lecture4> node grade.js
Grade: B Status: passed
Some things need improvement!
PS C:\Users\Goga Gogaladze\Desktop\10x\Lecture4> node grade.js
Grade: A Status: passed
Good Job!
PS C:\Users\Goga Gogaladze\Desktop\10x\Lecture4> node grade.js
Grade: A+ Status: passed
Impressive!
```
