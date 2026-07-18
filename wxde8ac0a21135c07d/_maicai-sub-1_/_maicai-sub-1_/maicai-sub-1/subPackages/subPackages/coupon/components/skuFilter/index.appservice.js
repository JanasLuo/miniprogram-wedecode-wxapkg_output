$gwx62_XC_99=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_99 || [];
function gz$gwx62_XC_99_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_99_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_99_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_99_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sku-filter-wrapper'])
Z([3,'sku-nav'])
Z([3,'top'])
Z([3,'orderSku'])
Z([a,[3,'filter-item '],[[2,'?:'],[[2,'==='],[[7],[3,'tagSelect']],[1,1]],[1,'tag-select'],[1,'']]])
Z([3,'category'])
Z([a,[3,'filter-icon '],[[2,'?:'],[[6],[[7],[3,'categoryStatus']],[3,'isFold']],[1,'rotate'],[1,'']]])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/sku_filter_pull_active.15ee4f.png'])
Z(z[3])
Z([3,'filter-item'])
Z([3,'order'])
Z([a,z[6][1],[[2,'?:'],[[6],[[7],[3,'orderStatus']],[3,'isFold']],[1,'rotate'],[1,'']]])
Z(z[7])
Z(z[3])
Z([3,'filter-item screen'])
Z([3,'screen'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'screenStatus']],[3,'isFold']]],[[6],[[6],[[7],[3,'screenStatus']],[3,'aggregationItemList']],[3,'length']]])
Z([3,'filter-icon'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/sku_filter_screen_active.2ea061.png'])
Z(z[17])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/sku_filter_screen.fc0eed.png'])
Z([[2,'&&'],[[7],[3,'filterItems']],[[6],[[7],[3,'filterItems']],[3,'length']]])
Z([3,'bottom'])
Z([[7],[3,'priceScrollLeft']])
Z([1,true])
Z([3,'selector category'])
Z([[2,'?:'],[[6],[[7],[3,'categoryStatus']],[3,'isFold']],[1,'height: 660rpx'],[1,'height: 0rpx']])
Z([a,[3,'level1 '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'categoryStatus']],[3,'selectedLevel2Id']],[1,0]],[1,'full'],[1,'']]])
Z(z[24])
Z([[7],[3,'categoryList']])
Z([3,'unique'])
Z([3,'onCategoryClick'])
Z([a,[3,'level-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'categoryStatus']],[3,'selectedLevel1Id']],[[6],[[7],[3,'item']],[3,'userCategoryId']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'userCategoryId']])
Z([1,1])
Z([[6],[[7],[3,'item']],[3,'userCategoryName']])
Z([[2,'==='],[[6],[[7],[3,'categoryStatus']],[3,'selectedLevel2Id']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'categoryStatus']],[3,'selectedLevel2Id']],[[6],[[7],[3,'item']],[3,'userCategoryId']]])
Z([3,'icon'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/sku_filter_tick.bd8872.png'])
Z([3,'level2'])
Z(z[24])
Z([[7],[3,'subCategoryList']])
Z(z[30])
Z(z[31])
Z([a,z[32][1],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'categoryStatus']],[3,'selectedLevel2Id']],[[6],[[7],[3,'item']],[3,'userCategoryId']]],[1,'active'],[1,'']]])
Z(z[33])
Z([1,2])
Z(z[35])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'userCategoryId']],[1,0]])
Z(z[37])
Z(z[38])
Z(z[39])
Z([[7],[3,'orders']])
Z(z[30])
Z([3,'selectOrder'])
Z([a,[3,'order-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'orderStatus']],[3,'selectedOrder']],[[6],[[7],[3,'item']],[3,'value']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'label']])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([[2,'==='],[[6],[[7],[3,'orderStatus']],[3,'selectedOrder']],[[6],[[7],[3,'item']],[3,'value']]])
Z([3,'order-icon'])
Z(z[39])
Z([[2,'||'],[[6],[[7],[3,'orderStatus']],[3,'isFold']],[[6],[[7],[3,'categoryStatus']],[3,'isFold']]])
Z([3,'onScreenChange'])
Z([3,'onSearchOptions'])
Z([3,'search-result-screen-popup'])
Z([1,false])
Z([[7],[3,'screenData']])
Z([[6],[[7],[3,'screenStatus']],[3,'isFold']])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_99_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_99_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_99=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_99=true;
var x=['./maicai-sub-1/subPackages/subPackages/coupon/components/skuFilter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_99_1()
var bKRB=_n('view')
_rz(z,bKRB,'class',0,e,s,gg)
var xMRB=_n('view')
_rz(z,xMRB,'class',1,e,s,gg)
var fORB=_n('div')
_rz(z,fORB,'class',2,e,s,gg)
var cPRB=_mz(z,'view',['bindtap',3,'class',1,'data-type',2],[],e,s,gg)
var hQRB=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(cPRB,hQRB)
_(fORB,cPRB)
var oRRB=_mz(z,'view',['bindtap',8,'class',1,'data-type',2],[],e,s,gg)
var cSRB=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(oRRB,cSRB)
_(fORB,oRRB)
var oTRB=_mz(z,'view',['bindtap',13,'class',1,'data-type',2],[],e,s,gg)
var lURB=_v()
_(oTRB,lURB)
if(_oz(z,16,e,s,gg)){lURB.wxVkey=1
var aVRB=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(lURB,aVRB)
}
else{lURB.wxVkey=2
var tWRB=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(lURB,tWRB)
}
lURB.wxXCkey=1
lURB.wxXCkey=3
lURB.wxXCkey=3
_(fORB,oTRB)
_(xMRB,fORB)
var oNRB=_v()
_(xMRB,oNRB)
if(_oz(z,21,e,s,gg)){oNRB.wxVkey=1
var eXRB=_mz(z,'scroll-view',['class',22,'scrollLeft',1,'scrollX',2],[],e,s,gg)
_(oNRB,eXRB)
}
var bYRB=_n('slot')
_(xMRB,bYRB)
oNRB.wxXCkey=1
oNRB.wxXCkey=3
_(bKRB,xMRB)
var oZRB=_mz(z,'view',['class',25,'style',1],[],e,s,gg)
var x1RB=_mz(z,'scroll-view',['class',27,'scrollY',1],[],e,s,gg)
var o2RB=_v()
_(x1RB,o2RB)
var f3RB=function(h5RB,c4RB,o6RB,gg){
var o8RB=_mz(z,'view',['bindtap',31,'class',1,'data-id',2,'data-level',3,'data-name',4],[],h5RB,c4RB,gg)
var l9RB=_v()
_(o8RB,l9RB)
if(_oz(z,36,h5RB,c4RB,gg)){l9RB.wxVkey=1
var a0RB=_v()
_(l9RB,a0RB)
if(_oz(z,37,h5RB,c4RB,gg)){a0RB.wxVkey=1
var tASB=_mz(z,'image',['class',38,'src',1],[],h5RB,c4RB,gg)
_(a0RB,tASB)
}
a0RB.wxXCkey=1
a0RB.wxXCkey=3
}
l9RB.wxXCkey=1
l9RB.wxXCkey=3
_(o6RB,o8RB)
return o6RB
}
o2RB.wxXCkey=4
_2z(z,29,f3RB,e,s,gg,o2RB,'item','index','unique')
_(oZRB,x1RB)
var eBSB=_mz(z,'scroll-view',['class',40,'scrollY',1],[],e,s,gg)
var bCSB=_v()
_(eBSB,bCSB)
var oDSB=function(oFSB,xESB,fGSB,gg){
var hISB=_mz(z,'view',['bindtap',44,'class',1,'data-id',2,'data-level',3,'data-name',4],[],oFSB,xESB,gg)
var oJSB=_v()
_(hISB,oJSB)
if(_oz(z,49,oFSB,xESB,gg)){oJSB.wxVkey=1
}
var cKSB=_v()
_(hISB,cKSB)
if(_oz(z,50,oFSB,xESB,gg)){cKSB.wxVkey=1
var oLSB=_mz(z,'image',['class',51,'src',1],[],oFSB,xESB,gg)
_(cKSB,oLSB)
}
oJSB.wxXCkey=1
cKSB.wxXCkey=1
cKSB.wxXCkey=3
_(fGSB,hISB)
return fGSB
}
bCSB.wxXCkey=4
_2z(z,42,oDSB,e,s,gg,bCSB,'item','index','unique')
_(oZRB,eBSB)
_(bKRB,oZRB)
var lMSB=_v()
_(bKRB,lMSB)
var aNSB=function(ePSB,tOSB,bQSB,gg){
var xSSB=_mz(z,'view',['bindtap',55,'class',1,'data-label',2,'data-value',3],[],ePSB,tOSB,gg)
var oTSB=_v()
_(xSSB,oTSB)
if(_oz(z,59,ePSB,tOSB,gg)){oTSB.wxVkey=1
var fUSB=_mz(z,'image',['class',60,'src',1],[],ePSB,tOSB,gg)
_(oTSB,fUSB)
}
oTSB.wxXCkey=1
oTSB.wxXCkey=3
_(bQSB,xSSB)
return bQSB
}
lMSB.wxXCkey=4
_2z(z,53,aNSB,e,s,gg,lMSB,'item','index','unique')
var oLRB=_v()
_(bKRB,oLRB)
if(_oz(z,62,e,s,gg)){oLRB.wxVkey=1
}
oLRB.wxXCkey=1
_(r,bKRB)
var cVSB=_mz(z,'search-result-screen-popup',['bind:skuNavChange',63,'bind:tapSearchOptions',1,'class',2,'isShowPrice',3,'screenData',4,'show',5],[],e,s,gg)
_(r,cVSB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_99";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_99();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai-sub-1/subPackages/subPackages/coupon/components/skuFilter/index.wxml'] = [$gwx62_XC_99, './maicai-sub-1/subPackages/subPackages/coupon/components/skuFilter/index.wxml'];else __wxAppCode__['maicai-sub-1/subPackages/subPackages/coupon/components/skuFilter/index.wxml'] = $gwx62_XC_99( './maicai-sub-1/subPackages/subPackages/coupon/components/skuFilter/index.wxml' );
	;__wxRoute = "maicai-sub-1/subPackages/subPackages/coupon/components/skuFilter/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai-sub-1/subPackages/subPackages/coupon/components/skuFilter/index.js";define("maicai-sub-1/subPackages/subPackages/coupon/components/skuFilter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../maicai/mt-app-adaptor").getApp,t=require("../../../../../../maicai/npm/@babel/runtime/helpers/interopRequireDefault").default,a=t(require("../../../../../../maicai/npm/@babel/runtime/regenerator/index")),r=t(require("../../../../../../maicai/npm/@babel/runtime/helpers/extends")),s=t(require("../../../../../../maicai/npm/@babel/runtime/helpers/asyncToGenerator")),c=require("../../../../../../maicai/utils/component"),n=require("../../../../../../maicai/utils/wx-api"),o=require("../../services/index.js"),i=e();function u(e){return new Promise((function(t){setTimeout(t,e)}))}var l=[{label:"综合排序",value:0},{label:"销量从高到低",value:5},{label:"价格从低到高",value:1},{label:"价格从高到低",value:2}];c(new function(){this.methods={toggle:function(e){var t=this.data,a=t.categoryStatus,r=t.orderStatus,s=t.screenStatus,c=t.showQuickFilter,n=t.hasTitle;if(c!==e&&!(a.isFold||r.isFold||s.isFold)){var o,i=this.data.hasPriceSelector;o=("addon"===this.data.source?100:80)+(i?88:0)+(n?80:0)+"rpx",this.setData({showQuickFilter:e,blankHeight:o})}},onPageScroll:function(e){var t=this;return(0,s.default)(a.default.mark((function r(){var s,c,n,o,i,u,l;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!t.disabledToggle){a.next=2;break}return a.abrupt("return");case 2:if(t.data.multiGiftCoupon){a.next=22;break}return t.disabledToggle=!0,s=t.data.windowHeight,c=e.scrollTop,a.next=8,t.getRect(".blank");case 8:return n=a.sent,o=n.top,a.next=12,t.getRect(".page-container",!1);case 12:if(i=a.sent,u=i.height,l=o>(t.lastTop||0),c<=0&&(l=!0),t.lastTop=o,!(s<u&&o<=s-u)){a.next=20;break}return t.disabledToggle=!1,a.abrupt("return");case 20:t.toggle(l),t.disabledToggle=!1;case 22:case"end":return a.stop()}}),r)})))()},onReachBottom:function(){return(0,s.default)(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:console.log("bottom");case 1:case"end":return e.stop()}}),e)})))()},getRect:function(e,t){void 0===t&&(t=!0);var a=t?this.createSelectorQuery():n.createSelectorQuery();return new Promise((function(t){a.select(e).boundingClientRect((function(e){t(e||{})})).exec()}))},emitEvent:function(){var e=this.data,t=e.selectedIndex,a=e.categoryStatus,s=e.orderStatus,c=e.screenStatus,n=e.extensions,o=e.filterItems,i={promotionListRequestBody:(0,r.default)({aggregationItemList:c.aggregationItemList,filterItem:o[t],extensions:n},this.data.options),orderBy:s.selectedOrder};a.selectedLevel2Id&&(i.categoryId=a.selectedLevel2Id),this.triggerEvent("search",i)},_clearScreenData:function(){var e=this;return(0,s.default)(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise((function(t){e.setData({"screenStatus.aggregationItemList":[],selectedIndex:0,priceScrollLeft:0},t)})));case 1:case"end":return t.stop()}}),t)})))()},fetchScreenData:function(){var e=this,t={poiId:i.$poiId},a=this.data,r=a.isCoupon,s=a.promotionId;r?t.couponId=s:t.promotionId=s;var c=this.data.categoryStatus;c.selectedLevel2Id&&(t.categoryId=c.selectedLevel2Id),o.searchResultScreen(t,this.data.options).then((function(t){var a=!1,r="addon"===e.data.source?"180rpx":e.data.hasTitle?"152rpx":"52rpx";t.filterItems&&t.filterItems.length&&(a=!0,r="addon"===e.data.source?"268rpx":e.data.hasTitle?"240rpx":"140rpx",e.triggerEvent("hasPriceSelector",a)),e.setData({screenData:t,filterItems:t.filterItems||[],hasPriceSelector:a,blankHeight:r})}))},getFilterList:function(){var e=this,t={poiId:i.$poiId},a=this.data,r=a.isCoupon,s=a.promotionId;r?t.couponId=s:t.promotionIds=[s],o.getFilterList(t,this.data.options).then((function(t){var a=t.userCategoryBuckets;a.length&&(e._formatFilterData(a),e.setData({categoryList:a,subCategoryList:e.cache_data[e.data.categoryStatus.selectedLevel1Id]}))})).catch((function(t){console.error(t.message),e.toast(t.message||"获取分类列表失败!")}))},_categoryClickCb:function(){var e=this;return(0,s.default)(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e._clearScreenData();case 2:return e.emitEvent(),e.fetchScreenData(),t.next=6,u(200);case 6:e.closeSelector("category");case 7:case"end":return t.stop()}}),t)})))()},onCategoryClick:function(e){var t=this,r=e.currentTarget.dataset,c=r.id,n=r.name,o=r.level;1===o&&this.setData({"categoryStatus.isInit":!1,"categoryStatus.selectedLevel1Id":c,"categoryStatus.selectedLevel1Name":n,"categoryStatus.selectedLevel2Id":0==+c?0:"","categoryStatus.selectedLevel2Name":"全部分类",subCategoryList:this.cache_data[c]||[]},(0,s.default)(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:0===c&&(i.$lxLog.mc("b_u936g846"),t._categoryClickCb());case 1:case"end":return e.stop()}}),e)})))),2===o&&(i.$lxLog.mc("b_0t2v06vb"),this.setData({"categoryStatus.selectedLevel2Id":c,"categoryStatus.selectedLevel2Name":n},(0,s.default)(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t._categoryClickCb();case 1:case"end":return e.stop()}}),e)})))))},_formatFilterData:function(e){var t=this;e.forEach((function(e){var a=e.subUserCategoryBuckets,r=void 0===a?[]:a;t.cache_map[e.userCategoryId]={name:e.userCategoryName},r.forEach((function(e){t.cache_map[e.userCategoryId]={name:e.userCategoryName}})),r.unshift({userCategoryId:e.userCategoryId,userCategoryName:"全部"+e.userCategoryName,count:e.count}),t.cache_data[e.userCategoryId]=r})),this.cache_data[0]=[{userCategoryId:0,userCategoryName:"",count:0}],e.unshift({userCategoryId:0,userCategoryName:"全部分类",count:0,subUserCategoryBuckets:this.cache_data[0]})},onSearchOptions:function(e){var t=e.detail,a=t.field,r=t.options;switch(a){case"options":var s={index_id:r.index,feature:r.feature,feature_name:r.featureName,feature_index:r.featureIndex};console.log(s),r&&!r.is_selected?i.$lxLog.mc("b_pyh1a6hp",s):i.$lxLog.mc("b_slkud2wg",s);break;case"onOk":i.$lxLog.mc("b_1bsnrdoq");break;case"reset":i.$lxLog.mc("b_xy8mdvx7")}},onScreenChange:function(e){var t=this,a=e.detail.aggregationItemList;a&&this.setData({"screenStatus.aggregationItemList":a,"screenStatus.isFold":!1},(function(){t.emitEvent()}))},selectOrder:function(e){var t=this,r=this.data.orderStatus.selectedOrder,c=e.currentTarget.dataset,n=c.value,o=c.label;switch(this.setData({"orderStatus.isInit":!1,"orderStatus.selectedOrder":n,"orderStatus.selectedLabel":o},(0,s.default)(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r!==n&&t.emitEvent(),e.next=3,u(200);case 3:t.closeSelector("order");case 4:case"end":return e.stop()}}),e)})))),n){case 0:i.$lxLog.mc("b_chaoshi_ul6uwigw_mc");break;case 5:i.$lxLog.mc("b_chaoshi_ncxfhf7a_mc");break;case 1:i.$lxLog.mc("b_chaoshi_ho33ekfa_mc");break;case 2:i.$lxLog.mc("b_chaoshi_17y234y5_mc")}},selecteItem:function(e){var t=this,r=this.data,c=r.selectedIndex,n=r.filterItems,o=e.currentTarget.dataset.index,u=n[o];i.$lxLog.mc("b_tdntaohk",{title:u.text,index_id:o,type:u.type}),this.setData({selectedIndex:o},(0,s.default)(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:c!==o&&t.emitEvent();case 1:case"end":return e.stop()}}),e)}))))},preventScroll:function(){},closeLayer:function(){this.setData({"categoryStatus.selectedLevel1Id":0,"categoryStatus.selectedLevel1Name":"全部分类","categoryStatus.selectedLevel2Id":0,"categoryStatus.selectedLevel2Name":"全部分类",subCategoryList:this.cache_data[0]||[]}),this.data.categoryStatus.isFold&&i.$lxLog.mc("b_j0hkukf8"),this.closeSelector("category"),this.closeSelector("order")},openSelector:function(e){var t={};t[e+"Status.isFold"]=!0,this.setData(t)},closeSelector:function(e){var t,r=this,c=this.data[e+"Status"];return new Promise((t=(0,s.default)(a.default.mark((function t(s){var n;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return c.isFold||s(),(n={})[e+"Status.isFold"]=!1,r.setData(n),t.next=6,u(400);case 6:s();case 7:case"end":return t.stop()}}),t)}))),function(){return t.apply(this,arguments)}))},orderSku:function(e){var t=this;return(0,s.default)(a.default.mark((function r(){var s,c,n;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=e.currentTarget.dataset.type,a.next=3,t.getRect(".selector");case 3:c=a.sent,n=c.top,t.setData({layerMarginTop:2*n+10+"rpx"}),a.t0=s,a.next="category"===a.t0?9:"order"===a.t0?21:"screen"===a.t0?32:44;break;case 9:if(i.$lxLog.mc("b_f0a5lurs"),t.data.categoryStatus.isFold){a.next=19;break}return a.next=14,t.closeSelector("screen");case 14:return a.next=16,t.closeSelector("order");case 16:t.openSelector(s),a.next=20;break;case 19:t.closeSelector("category");case 20:return a.abrupt("break",44);case 21:if(t.data.orderStatus.isFold){a.next=30;break}return a.next=25,t.closeSelector("screen");case 25:return a.next=27,t.closeSelector("category");case 27:t.openSelector(s),a.next=31;break;case 30:t.closeSelector("order");case 31:return a.abrupt("break",44);case 32:if(i.$lxLog.mc("b_wad65351"),t.data.screenStatus.isFold){a.next=42;break}return a.next=37,t.closeSelector("category");case 37:return a.next=39,t.closeSelector("order");case 39:t.openSelector(s),a.next=43;break;case 42:t.closeSelector("screen");case 43:return a.abrupt("break",44);case 44:case"end":return a.stop()}}),r)})))()}},this.properties={promotionId:{type:Number,observer:function(){var e=this;this.cache_data||(this.cache_data={},this.cache_map={});var t=i.getModule("systemInfo").getScreenInfo().windowHeight;setTimeout((function(){e.setData({windowHeight:t})}),500),this.getFilterList(),setTimeout((function(){e.fetchScreenData()}),0)}},extensions:{type:String,value:""},isCoupon:{type:Boolean,value:!1},options:{type:Object,value:{}},source:String,hasTitle:{type:Boolean,value:!1}},this.data={orders:l,blankHeight:"152rpx",hasPriceSelector:!1,showQuickFilter:!0,screenData:null,categoryList:null,subCategoryList:null,filterItems:[],selectedIndex:0,categoryStatus:{selectedLevel1Id:0,selectedLevel1Name:"全部分类",selectedLevel2Id:0,selectedLevel2Name:"全部分类",isFold:!1,isInit:!0},orderStatus:{selectedOrder:0,selectedLabel:"综合排序",isFold:!1,isInit:!0},screenStatus:{isFold:!1,aggregationItemList:[]},layerMarginTop:0}});
},{isPage:false,isComponent:true,currentFile:'maicai-sub-1/subPackages/subPackages/coupon/components/skuFilter/index.js'});require("maicai-sub-1/subPackages/subPackages/coupon/components/skuFilter/index.js");