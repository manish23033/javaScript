# # rows = int (input("enter the number :   "))
# # for i in range(rows)   :
# #     for j in range(i+1)  :
# #         print("* ", end="   ")
# #     print("\n")

# rows = int (input("enter the number :   "))
# for i in range (rows, 0 , -1):
#     for j in range (0 , i):
#         print("*", end="  ")
# #     print("\n")     


# n = 5 
# for i in range(n):
#     for j in range (i+1):
#         print("*",end=" ")
#     print("\n")

# for i in range(n):
#     for j in range (n-i-1):      
#          print("*",end= " ")
#     print('\n')   




# num = [1  , 3, 4, 4, 5 ]
# num1 = [ x**2 for x in num if x%2==0 ]
# print(num1)



# m = open("file.txt" , "w")
# data = m.write("hey manish")
# print(data)

# with open("file.txt" , "w") as m :
#     m.write("hey sinamika")
#     m.write("hey gandu")


# A=["hello","hey"]
# m = open("file2.txt","w")
# m.writelines(A)
# m.close()
# m=open("file2.txt","r")
# lines =m.read()
# count=0
# for line in lines :
#     count+=1
#     print("line{}:{}".format(count,line.strip()))



# # 
# m =open("file3.txt","x")
# print(m)
# k = m.write()
# print(k,"hey")


# k = open("file2.txt","r")
# print("the file pointer is at byte:",k.tell())
# m=k.read()
# k.seek(10)
# print("after reading :",k.tell())



# import os
# os.rename("file2.txt","alt.txt")
# os.remove("alt.txt")
# os.mkdir("new")
# os.chdir("PS C:\Users\mka91\Downloads\java script>")
# print("changed")
# # c=os.getcwd()
# # print("give output :",c)
# directory ="PS"
# parent = "C:\Users\Downloads    "
# path = os,path.join(parent,directory)
# os.rmdir(path)


