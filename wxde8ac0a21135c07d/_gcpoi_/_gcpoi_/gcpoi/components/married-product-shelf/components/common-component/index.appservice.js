$gwx49_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_20 || [];
function gz$gwx49_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrollShelf'])
Z([3,'scrollToLower'])
Z([a,[3,'general-product-shelf '],[[2,'?:'],[[7],[3,'isListPage']],[1,'listpage'],[1,'']]])
Z([[7],[3,'topNum']])
Z([3,'true'])
Z([3,'50rpx'])
Z([3,'index'])
Z([[7],[3,'currentProductList']])
Z(z[6])
Z([3,'general-product-shelf-item'])
Z([[7],[3,'isListPage']])
Z([[7],[3,'navData']])
Z([a,[3,'shelf-filter-nav-wrapper '],[[2,'?:'],[[7],[3,'navBarFixed']],[1,'navBarFixed'],[1,'']]])
Z([[2,'==='],[[7],[3,'shelfNavLevel']],[1,1]])
Z([3,'selectFirstCatalog'])
Z([[7],[3,'channel']])
Z(z[10])
Z([1,2])
Z([[7],[3,'shelfNavTags']])
Z([3,'shelf-filter-two-level'])
Z(z[14])
Z(z[15])
Z([1,1])
Z(z[18])
Z([[2,'>'],[[6],[[6],[[7],[3,'currentCatalog']],[3,'childNavTags']],[3,'length']],[1,2]])
Z([3,'selectSecondCatalog'])
Z(z[15])
Z(z[17])
Z([[6],[[7],[3,'currentCatalog']],[3,'childNavTags']])
Z([3,'goToProductDetail'])
Z(z[15])
Z([[7],[3,'picAspectRatio']])
Z([[6],[[7],[3,'item']],[3,'productLineCount']])
Z([[6],[[7],[3,'item']],[3,'products']])
Z([[2,'!'],[[7],[3,'isListPage']]])
Z([3,'goToMoreProducts'])
Z(z[15])
Z([[7],[3,'currentNavTagId']])
Z([[6],[[7],[3,'item']],[3,'moreRedirectText']])
Z([[7],[3,'poiid']])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_20=true;
var x=['./gcpoi/components/married-product-shelf/components/common-component/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_20_1()
var lQI=_mz(z,'scroll-view',['bindscroll',0,'bindscrolltolower',1,'class',1,'scrollTop',2,'scrollY',3,'upperThreshold',4],[],e,s,gg)
var aRI=_v()
_(lQI,aRI)
var tSI=function(bUI,eTI,oVI,gg){
var oXI=_n('view')
_rz(z,oXI,'class',9,bUI,eTI,gg)
var cZI=_mz(z,'header',['isListPage',10,'navData',1],[],bUI,eTI,gg)
_(oXI,cZI)
var h1I=_n('view')
_rz(z,h1I,'class',12,bUI,eTI,gg)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,13,bUI,eTI,gg)){o2I.wxVkey=1
var c3I=_mz(z,'nav',['bind:selectCatalog',14,'channel',1,'isListPage',2,'level',3,'shelfNavTags',4],[],bUI,eTI,gg)
_(o2I,c3I)
}
else{o2I.wxVkey=2
var o4I=_n('view')
_rz(z,o4I,'class',19,bUI,eTI,gg)
var a6I=_mz(z,'nav',['bind:selectCatalog',20,'channel',1,'level',2,'shelfNavTags',3],[],bUI,eTI,gg)
_(o4I,a6I)
var l5I=_v()
_(o4I,l5I)
if(_oz(z,24,bUI,eTI,gg)){l5I.wxVkey=1
var t7I=_mz(z,'nav',['bind:selectCatalog',25,'channel',1,'level',2,'shelfNavTags',3],[],bUI,eTI,gg)
_(l5I,t7I)
}
l5I.wxXCkey=1
l5I.wxXCkey=3
_(o2I,o4I)
}
o2I.wxXCkey=1
o2I.wxXCkey=3
o2I.wxXCkey=3
_(oXI,h1I)
var e8I=_mz(z,'product',['bind:goToProductDetail',29,'channel',1,'picAspectRatio',2,'productLineCount',3,'products',4],[],bUI,eTI,gg)
_(oXI,e8I)
var fYI=_v()
_(oXI,fYI)
if(_oz(z,34,bUI,eTI,gg)){fYI.wxVkey=1
var b9I=_mz(z,'footer',['bind:goToMoreProducts',35,'channel',1,'currentNavTagId',2,'moreRedirectText',3,'poiid',4,'product',5],[],bUI,eTI,gg)
_(fYI,b9I)
}
fYI.wxXCkey=1
fYI.wxXCkey=3
_(oVI,oXI)
return oVI
}
aRI.wxXCkey=4
_2z(z,7,tSI,e,s,gg,aRI,'item','index','index')
_(r,lQI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/married-product-shelf/components/common-component/index.wxml'] = [$gwx49_XC_20, './gcpoi/components/married-product-shelf/components/common-component/index.wxml'];else __wxAppCode__['gcpoi/components/married-product-shelf/components/common-component/index.wxml'] = $gwx49_XC_20( './gcpoi/components/married-product-shelf/components/common-component/index.wxml' );
	;__wxRoute = "gcpoi/components/married-product-shelf/components/common-component/index";__wxRouteBegin = true;__wxAppCurrentFile__="gcpoi/components/married-product-shelf/components/common-component/index.js";define("gcpoi/components/married-product-shelf/components/common-component/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./constant.js"),a=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0});Component({properties:{poiid:{type:Number|String},shelfnavtagid:{type:Number|String},cityid:{type:Number|String},lng:{type:Number|String},lat:{type:Number|String},isListPage:{type:Boolean,default:!1},channel:{type:String,default:"dp"},env:{type:String,default:"prod"}},data:{clienttype:"",pageno:1,pagesize:20,totalPage:"",shelfNavTags:[],shelfNavLevel:"",currentProductList:[],navData:"",shelfcomponentid:"",currentCatalog:{},currentNavTagId:"",navBarFixed:!1,topNum:0,picAspectRatio:"",navApi:"",productApi:"",lazyLoadDone:!0},methods:{fetchShelfNav:function(){var t=this;this.data.poiid&&a.request({url:t.data.navApi,data:{poiid:this.data.poiid,cityid:this.data.cityid,lng:this.data.lng||"",lat:this.data.lat||"",h5clienttype:this.data.clienttype},success:function(a){if(a&&a.data&&a.data.shelfNavComponents&&a.data.shelfNavComponents.length){var e=a.data.shelfNavComponents[0];if(e.shelfNavComponent&&e.shelfNavComponent.shelfNavTags&&e.shelfNavComponent.shelfNavTags.length){var n=e.shelfComponentId,i=e.shelfNavComponent.shelfNavTags,s=e.shelfNavComponent.shelfNavStyles.length;1===s?t.triggerEvent("lxFirstNavMv"):(t.triggerEvent("lxFirstNavMv"),t.triggerEvent("lxSecondNavMv")),i[0].selected=!0,i[0].childNavTags&&(i[0].childNavTags[0].selected=!0),t.setData({navData:e,shelfcomponentid:n,shelfNavTags:i,shelfNavLevel:s}),t.initSetCurrentCatalog(),t.getProductByCurrentTag()}}}})},fetchShelfProduct:function(t){this.fetchShelfProductByParams(t,this.getProductRes.bind(this))},getProductRes:function(t){var a=this;t.productComponents.map((function(t){a.setData({totalPage:t.totalPage,picAspectRatio:t.picAspectRatio}),a.data.isListPage||(t.products=t.products&&t.products.slice(0,t.displayThreshold)),t.products.map((function(t){a.handleTag(t),t.titleDesc||a.showTagByLength(t)}));var e=t.products.map((function(t){return t.productId}));a.triggerEvent("lXAnalytics",e),a.handleLineCount(t.products)})),a.setData({currentProductList:t&&t.productComponents})},fetchShelfProductByParams:function(t,e){a.request({url:this.data.productApi,data:{poiid:this.data.poiid,cityid:this.data.cityid,shelfcomponentid:this.data.shelfcomponentid,lng:this.data.lng||"",lat:this.data.lat||"",pageno:this.data.pageno,pagesize:this.data.isListPage?this.data.pagesize:"",h5clienttype:this.data.clienttype,shelfnavtagid:t,ispoiview:!this.data.isListPage},success:function(t){e(t.data)}})},getClientTypeByChannel:function(){"dp"===this.data.channel?this.setData({clienttype:t.clientTypeMap[t.platformMap.DP_WX_MINI]}):this.setData({clienttype:t.clientTypeMap[t.platformMap.MT_WX_MINI]})},getApiByChannelEnv:function(){var t={beta:"https://mapi.51ping.com",prod:"https://mapi.dianping.com"},a={beta:"https://test.i.meituan.com",prod:"https://i.meituan.com"},e="/general/platform/dztg/poipaginationshelfnav.json",n="/general/platform/dztg/poipaginationshelfproduct.json";"dp"===this.data.channel&&"beta"===this.data.env?(e=t.beta+e,n=t.beta+n):"dp"===this.data.channel&&"prod"===this.data.env?(e=t.prod+e,n=t.prod+n):"mt"===this.data.channel&&"beta"===this.data.env?(e=a.beta+e,n=a.beta+n):(e=a.prod+e,n=a.prod+n),this.setData({navApi:e,productApi:n})},initSetCurrentCatalog:function(){var t,a=this,e=a.data.shelfNavTags.findIndex((function(t){return t.navTagId==a.data.shelfnavtagid}));-1===e&&(e=a.data.shelfNavTags.findIndex((function(t){return t.childNavTags&&t.childNavTags.find((function(t){return t.navTagId==a.data.shelfnavtagid}))})),a.data.shelfNavTags.forEach((function(e){var n=e.childNavTags&&e.childNavTags.findIndex((function(t){return t.navTagId==a.data.shelfnavtagid}));-1!==n&&(t=n)}))),-1!==e&&e||(e=0),-1!==t&&t||(t=0),a.setData({currentCatalog:{navTagId:a.data.shelfNavTags[e]&&a.data.shelfNavTags[e].navTagId,childNavTags:a.data.shelfNavTags[e]&&a.data.shelfNavTags[e].childNavTags}}),a.data.shelfNavTags[e]&&(a.data.shelfNavTags[e].selected=!0),a.data.shelfNavTags[e].childNavTags&&a.data.shelfNavTags[e].childNavTags[t]&&(a.data.shelfNavTags[e].childNavTags[t].selected=!0)},getProductByCurrentTag:function(){this.setData({pageno:1});var t=this.data.currentCatalog.childNavTags?this.data.currentCatalog.childNavTags.find((function(t){return!0===t.selected})).navTagId:this.data.currentCatalog.navTagId;this.setData({currentNavTagId:t}),this.fetchShelfProduct(t)},handleTag:function(t){t.normalTags=t.productTags&&t.productTags.filter((function(t){return 1===t.type})),t.discountTags=t.productTags&&t.productTags.find((function(t){return 2===t.type})),t.TitleTags=t.productTags&&t.productTags.find((function(t){return 3===t.type})),t.subTitleTags=t.productTags&&t.productTags.find((function(t){return 4===t.type}))},showTagByLength:function(t){var a=[];t.normalTags&&t.normalTags.forEach((function(e){a.push(e.desc),a.join("").length>11&&(t.normalTags=t.normalTags&&t.normalTags.slice(0,a.length>=3?2:a.length))}))},handleLineCount:function(t){for(var a=0;a<t.length;a++){if(!t[2*a]||!t[2*a+1])return;var e=t[2*a].productLineCount>t[2*a+1].productLineCount?t[2*a].productLineCount:t[2*a+1].productLineCount;t[2*a].productLineCount=t[2*a+1].productLineCount=e}},lazyLoadProducts:function(){var t=this.data.pageno+1;if(!(t>this.data.totalPage)&&this.data.isListPage){this.setData({pageno:t,lazyLoadDone:!1});var a=this.data.currentCatalog.childNavTags?this.data.currentCatalog.childNavTags.find((function(t){return!0===t.selected})).navTagId:this.data.currentCatalog.navTagId;this.fetchShelfProductByParams(a,this.lazyLoadGetProducts.bind(this))}},lazyLoadGetProducts:function(t){var a=this,e=t.productComponents;e.map((function(t){t.products.map((function(t){a.handleTag(t),t.titleDesc||a.showTagByLength(t)})),a.handleLineCount(t.products)}));var n=this.data.currentProductList;n.map((function(t,a){t.products=t.products.concat(e[a].products)})),this.setData({currentProductList:n,lazyLoadDone:!0})},scrollShelf:function(t){this.data.isListPage&&(t.detail.scrollTop>49?this.setData({navBarFixed:!0}):this.setData({navBarFixed:!1}))},scrollToLower:function(){this.data.lazyLoadDone&&this.lazyLoadProducts()},selectFirstCatalog:function(t){this.goTop();var a=t.detail.navTagId;this.setCurrentCatalog(this.data.shelfNavTags,a),this.setSelectedStatus(this.data.shelfNavTags,a),this.setCurrentCatalogSelectedStatus(),this.getProductByCurrentTag(),this.triggerEvent("lxFirstNav")},selectSecondCatalog:function(t){this.goTop();var a=t.detail.navTagId;this.setCurrentCatalogSelectedStatus(a),this.getProductByCurrentTag(),this.triggerEvent("lxSecondNav")},setCurrentCatalog:function(t,a){var e={navTagId:a,childNavTags:this.getChildNavTagsById(t,a)};this.setData({currentCatalog:e})},getChildNavTagsById:function(t,a){return t.find((function(t){return t.navTagId===a})).childNavTags},setSelectedStatus:function(t,a){if(t&&t.length){a||(a=t[0].navTagId);var e=this.findNavIndexById(t,a);this.emptySelectedStatus(t),t[e].selected=!0,this.setData({shelfNavTags:t})}},setCurrentCatalogSelectedStatus:function(t){var a=this.data.currentCatalog;if(a.childNavTags&&a.childNavTags.length){t||(t=a.childNavTags[0].navTagId);var e=this.findNavIndexById(a.childNavTags,t);this.emptySelectedStatus(a.childNavTags),a.childNavTags[e].selected=!0,this.setData({currentCatalog:a})}},findNavIndexById:function(t,a){return t.findIndex((function(t){return t.navTagId===a}))},emptySelectedStatus:function(t){t&&t.map((function(t){return t.selected=!1}))},goTop:function(){this.setData({topNum:0})},goToProductDetail:function(t){this.triggerEvent("goToProductDetail",t.detail)},goToMoreProducts:function(t){this.triggerEvent("goToMoreProducts",t.detail)}},ready:function(){this.getClientTypeByChannel(),this.getApiByChannelEnv(),this.fetchShelfNav()}});
},{isPage:false,isComponent:true,currentFile:'gcpoi/components/married-product-shelf/components/common-component/index.js'});require("gcpoi/components/married-product-shelf/components/common-component/index.js");