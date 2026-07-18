$gwx60_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_5 || [];
function gz$gwx60_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTitle']])
Z([[7],[3,'curTitleConfig']])
Z([3,'title'])
Z([3,'handleLoadMore'])
Z([[2,'!'],[[7],[3,'hasMore']]])
Z([[7],[3,'isLoading']])
Z([3,'handleGoodsBuy'])
Z([3,'handleGoodsItemClick'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'borderRadiusType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buttonText']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buyBtnExpress']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buyButtonType']])
Z([3,'recommend-list'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'cornerMarkImage']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'cornerMarkType']])
Z([3,'goods-item-corner-mark'])
Z([3,'d'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'goodsMargin']])
Z([[7],[3,'heightStyle']])
Z([3,'cap-recommend'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'imageRatio']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'layout']])
Z([[7],[3,'recommendList']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'pageMargin']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showBuyButton']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showCornerMark']])
Z([[7],[3,'showLastSelfDefineItem']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showPrice']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showSoldNum']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showSubTitle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showTitle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showUmpTags']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'sizeType']])
Z([1,2])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'textAlignType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'textStyleType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'umpTagsMaxCount']])
Z([3,'last-item-in-list'])
Z(z[39])
Z([[7],[3,'skuData']])
Z([3,'handleSkuClose'])
Z(z[41])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_5=true;
var x=['./packages/async-usecenter/components/recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_5_1()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var o4=_n('a')
_rz(z,o4,'componentData',1,e,s,gg)
_(e2,o4)
}
var x5=_n('slot')
_rz(z,x5,'name',2,e,s,gg)
_(r,x5)
var o6=_mz(z,'e',['bind:load',3,'finished',1,'loading',2],[],e,s,gg)
var f7=_mz(z,'b',['bind:buy',6,'bind:item-click',1,'borderRadiusType',2,'buttonText',3,'buyBtnExpress',4,'buyButtonType',5,'class',6,'cornerMarkImage',7,'cornerMarkType',8,'goodsMargin',11,'heightStyle',12,'id',13,'imageFillStyle',14,'imageRatio',15,'layout',16,'list',17,'pageMargin',18,'showBuyButton',19,'showCornerMark',20,'showLastSelfDefineItem',21,'showOriginPrice',22,'showPrice',23,'showSoldNum',24,'showSubTitle',25,'showTitle',26,'showUmpTags',27,'sizeType',28,'skeletonNumber',29,'textAlignType',30,'textStyleType',31,'umpTagsMaxCount',32],['wx-goods-item-corner-mark',9,'wx-goods-item-ump-tags',10],e,s,gg)
var c8=_n('view')
_rz(z,c8,'slot',39,e,s,gg)
var h9=_n('slot')
_rz(z,h9,'name',40,e,s,gg)
_(c8,h9)
_(f7,c8)
_(o6,f7)
_(r,o6)
var b3=_v()
_(r,b3)
if(_oz(z,41,e,s,gg)){b3.wxVkey=1
var o0=_mz(z,'c',['bind:close',42,'featureSkuData',1,'themeClass',2],[],e,s,gg)
_(b3,o0)
}
e2.wxXCkey=1
e2.wxXCkey=3
b3.wxXCkey=1
b3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/recommend/index.wxml'] = [$gwx60_XC_5, './packages/async-usecenter/components/recommend/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/recommend/index.wxml'] = $gwx60_XC_5( './packages/async-usecenter/components/recommend/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/recommend/index.js";define("packages/async-usecenter/components/recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aY+m",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"aY+m":function(e,t,a){a.r(t);var i=a("Fcif"),o=a("taYb"),s=a("2wjL"),r=a("8B9M"),n=a("tqDJ"),d=a("GFa9"),l=a("OPDa"),h=a("XCh3"),m=a("jA1y"),c={coupon:(e,t)=>(t.item_id=e.activityId,t),note:(e,t)=>(t.item_id=e.noteId,t)},u={layout:1,size_type:0,border_radius_type:2,image_ratio:1,image_fill_style:1,text_style_type:1,text_align_type:"left",page_margin:16,goods_margin:8,show_title:!0,show_sub_title:!1,show_price:!0,show_origin_price:!1,show_buy_button:!1,show_corner_mark:!1,corner_mark_type:0},g=a("Xq7Z"),p={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"},y=a("1Uvd"),v=Object(r.a)();Component({behaviors:[],options:{multipleSlots:!0},properties:{bizName:String,goodsNumber:Number,layoutConfig:{type:Object,value:{},observer(e){e&&this.setData({curLayoutConfig:o.a.toCamelCase(e)})}},titleConfig:{type:Object,value:{}},pageRandomNumber:{type:String,value:Object(y.a)(8)},componentIndex:{type:Number,value:0},customRecommendName:{type:String,value:""},hasCustomClickHandler:{type:Boolean,value:!1},handleGoodsItemClick:{type:Function},handleGoodsBuy:{type:Function},showLastSelfDefineItem:{type:Boolean,value:!1},page:{type:Number,value:1},loadMore:{type:Boolean,value:!1},handleLoadMore:{type:Function}},data:{heightStyle:"",isLoading:!1,recommendList:[],curLayoutConfig:{},curTitleConfig:{},showTitle:!1,recommendName:"个性化推荐",themeClass:v.themeClass},attached(){this.initTitle(),this.initList()},ready(){var{sizeType:e,layout:t}=this.data.curLayoutConfig;if(+t===g.f.SMALL&&+e!==g.j.WATERFALL)return this.createSelectorQuery().select(".recommend-list >>> .c-goods-recommend >>> .goods-item").boundingClientRect(e=>{e&&e.height>0?this.setData({heightStyle:"overflow: hidden;height: "+Math.ceil(Number(e.height))+"px;"}):this.setData({heightStyle:"height: auto;"})}).exec();this.setData({heightStyle:"height: auto;"})},methods:{initTitle(){var e=o.a.toCamelCase(this.data.titleConfig||{}),{customRecommendName:t}=this.data,{recommendName:a}=this.data,i={title:e.title,show_method:e.showMethod,sub_title:e.subTitle,backgroundColor:e.backgroundColor};t?a=t:e.title&&e.showTitleComponent&&(a=e.title),this.setData({recommendName:a,curTitleConfig:i,showTitle:e.showTitleComponent||!1})},initList(){var e=Object(i.a)({},u,o.a.toSnakeCase(this.data.layoutConfig));this.setData({curLayoutConfig:o.a.toCamelCase(e)}),this.fetchList(1)},computedExtraRecs(){var{layout:e}=this.data.curLayoutConfig;return 1==+e?"note,coupon":""},fetchList(e){var t,{bizName:a,goodsNumber:r,recommendName:n,loadMore:d}=this.data;(t={page:e,pageSize:r,isMini:!0,bizName:a,buyerId:v.getBuyerId()||0,storeId:v.getOfflineId()||0,extraRecs:this.computedExtraRecs()},Object(m.c)({path:"/wscdeco/goods-api/recommend/list.json",data:t})).then(t=>{var{list:a=[],has_more:r=!1}=t,l=[],m=o.a.toCamelCase(a),u=m.some(e=>e.showRankingInfo),{heightStyle:g}=this.data;if(u&&-1!==g.indexOf("overflow")){var y=g.replace(/[^0-9]/gi,"");g="overflow: hidden;height:"+(+y+20)+"px"}m.map((e,t)=>{var a=this.getBannerId(t+1);e.type=e.itemType,"goods"!==e.type&&(e.isExtra=!0);var{rankNo:o,rankType:r}=e.extendedData||{},d="";o&&r&&(d="本店"+p[r]+"第"+o),e.showExtra=!!d,e.extra=[];var h={};d&&(e.extra.push({text:d,color:"var(--icon, #323233)"}),h={rank_type:r,rank_no:o});var m=Object(i.a)({item_id:e.id,item_type:e.type||"goods",banner_id:a,g_kdt_id:e.kdtId,alg:e.algs,recommend_name:n},h);return c[e.type]&&(m=c[e.type](e,m)),e.loggerParams=m,e.bannerId=a,e.h5Url=s.a.add(e.url,Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),e.url=s.a.add("/pages/goods/detail/index",Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),l.push(m),e});var v=this.data.recommendList.concat(m);this.setData({recommendList:v,isLoading:!1,hasMore:r&&d,page:e,heightStyle:g}),Object(h.a)(Object(h.b)("view",l)),this.triggerEvent("afterload",{recommendList:v})}).catch(()=>{this.setData({isLoading:!1})})},handleLoadMore(){this.data.isLoading||this.fetchList(this.data.page+1)},getBannerId(e){var{componentIndex:t,pageRandomNumber:a}=this.data;return l.a.getPageSpmTypeId()+"~recService."+(t+1)+"~"+e+"~"+a},handleGoodsItemClick(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsItemClick",e.detail);var{loggerParams:t=null,url:a="",alias:i,extendedData:o}=e.detail,r=a;if(!/^http[s]?:\/\//.test(a)&&t||(r="/pages/goods/detail/index?alias="+i),o&&o.isKdtUnion){var n=s.a.add(o.cpsPath,{s:o.shortUrl.split("/").pop()});wx.navigateToMiniProgram({appId:o.appid,path:n})}else d.a.navigate({url:r})},handleGoodsBuy(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsBuy",e.detail);var t=e.currentTarget.dataset.alias||e.detail.alias;Object(n.a)(t).then(e=>{this.setData({skuData:e})}).catch(e=>{})},handleSkuClose(){this.setData({"skuData.showGoodsSku":!1})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/recommend/index.js'});require("packages/async-usecenter/components/recommend/index.js");