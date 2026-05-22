import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { FlatList, RefreshControl } from 'react-native';
import { useInfiniteQuery } from '@tanstack/react-query';

import { ListItem } from '@/components/list/ListItem';
import { ListFooter } from '@/components/ListFooter';
import { Screen } from '@/components/Screen';
import { StateView } from '@/components/StateView';
import type { RootStackParamList } from '@/navigation/types';
import { fetchDemoItems, type DemoItem } from '@/pages/demo/mockData';
import { colors } from '@/styles/theme';

type Navigation = NativeStackNavigationProp<RootStackParamList>;

const pageSize = 8;

export function DemoListPage() {
  const navigation = useNavigation<Navigation>();
  const { data, fetchNextPage, hasNextPage, isError, isFetchingNextPage, isLoading, isRefetching, refetch } =
    useInfiniteQuery({
      queryKey: ['demo-items'],
      queryFn: ({ pageParam }) => fetchDemoItems(pageParam, pageSize),
      initialPageParam: 1,
      getNextPageParam: (lastPage) => {
        const loaded = lastPage.page * lastPage.pageSize;
        return loaded < lastPage.total ? lastPage.page + 1 : undefined;
      },
    });

  const items = data?.pages.flatMap((page) => page.list) ?? [];
  const finished = !hasNextPage && items.length > 0;
  const refreshing = isRefetching && !isFetchingNextPage;

  if (isLoading) {
    return (
      <Screen title="列表" scroll={false}>
        <StateView type="loading" />
      </Screen>
    );
  }

  if (isError) {
    return (
      <Screen title="列表" scroll={false}>
        <StateView
          type="error"
          description="网络开小差了，点击重试重新加载。"
          actionText="重试"
          onAction={() => void refetch()}
        />
      </Screen>
    );
  }

  return (
    <Screen title="列表" description="下拉刷新、分页加载、空态和详情跳转" scroll={false}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            colors={[colors.primary]}
            refreshing={refreshing}
            tintColor={colors.primary}
            onRefresh={() => void refetch()}
          />
        }
        renderItem={({ item, index }) => (
          <DemoRow
            item={item}
            isLast={index === items.length - 1}
            onPress={() => navigation.navigate('DemoDetail', { id: item.id, title: item.title })}
          />
        )}
        ListEmptyComponent={<StateView description="接口没有返回任何内容。" />}
        ListFooterComponent={<ListFooter loading={isFetchingNextPage} finished={finished} />}
        onEndReached={() => {
          if (hasNextPage && !isFetchingNextPage) {
            void fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.3}
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
}

function DemoRow({
  item,
  isLast,
  onPress,
}: {
  item: DemoItem;
  isLast: boolean;
  onPress: () => void;
}) {
  return (
    <ListItem
      description={item.description}
      isLast={isLast}
      onPress={onPress}
      title={item.title}
      value={item.time}
    />
  );
}
