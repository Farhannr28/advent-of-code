if __name__ == "__main__":
    with open("input/day1.txt", "r", encoding="utf-8") as file:
        input = [int(line.strip()) for line in file]
        count = {}
        for x in input:
            count[x] = count.get(x, 0) + 1
        count_list = [(k, v) for k, v in count.items()]
        count_list.sort(key=lambda x: x[1], reverse=True)
        print(count_list[0][0] * count_list[1][0] * count_list[2][0])
        