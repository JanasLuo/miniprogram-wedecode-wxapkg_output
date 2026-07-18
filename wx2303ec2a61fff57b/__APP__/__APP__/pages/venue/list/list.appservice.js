$gwx_XC_181=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_181 || [];
function gz$gwx_XC_181_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_181_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_181_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_181_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChangeLocation'])
Z([3,'onSearchTap'])
Z([[7],[3,'keyword']])
Z([3,'filter-menu'])
Z([[7],[3,'cityCode']])
Z([3,'toggleAreaPopup'])
Z([a,[3,'filter-right '],[[2,'?:'],[[7],[3,'selectedDistrictCode']],[1,'has'],[1,'']]])
Z([3,'arrow-down'])
Z([3,'20rpx'])
Z([3,'toggleFilterPopup'])
Z([a,z[6][1],[[2,'?:'],[[2,'!='],[[7],[3,'cateName']],[1,'全部分类']],[1,'has'],[1,'']]])
Z(z[7])
Z(z[8])
Z([3,'pop-wrap'])
Z([3,'onCloseFilterPopup'])
Z([3,'position: absolute;'])
Z([3,'position: absolute;height: calc(100vh - 160rpx);'])
Z([3,'top'])
Z([[7],[3,'filterPopup']])
Z([[7],[3,'categoryId3']])
Z([3,'onClickItem'])
Z([3,'onClickNav'])
Z([3,'tree-select-right'])
Z([3,'tree-right'])
Z([3,'48vh'])
Z([[7],[3,'filterItem']])
Z([3,'tree-select-left'])
Z([[7],[3,'mainActiveIndex']])
Z([3,'tree-left'])
Z([3,'onCloseAreaSelectionPopup'])
Z(z[15])
Z(z[15])
Z(z[17])
Z([[7],[3,'areaSelectionPopup']])
Z([[7],[3,'teachingDistricts']])
Z([[7],[3,'cityAreaData']])
Z([3,'index'])
Z([3,'onAreaClick'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'selectedDistrictCode']],[[6],[[7],[3,'item']],[3,'district']]],[1,'select-district'],[1,'']])
Z([[6],[[7],[3,'item']],[3,'district']])
Z([[6],[[7],[3,'item']],[3,'districtName']])
Z(z[40])
Z(z[39])
Z([3,'loadNextPage'])
Z([3,'scroll'])
Z([3,'list-container'])
Z([1,false])
Z([a,[3,'padding: '],[[7],[3,'padding']],[3,'px; padding-bottom: 0; padding-top: 0;']])
Z([3,'custom'])
Z([[2,'&&'],[[7],[3,'posts']],[[2,'>'],[[6],[[7],[3,'posts']],[3,'length']],[1,0]]])
Z([[7],[3,'posts']])
Z([3,'userId'])
Z([3,'goToCoachDetail'])
Z([3,'list-item'])
Z([[7],[3,'item']])
Z(z[54])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'=='],[[6],[[7],[3,'posts']],[3,'length']],[1,0]]])
Z([[7],[3,'loading']])
Z([[2,'&&'],[[7],[3,'finished']],[[2,'>'],[[6],[[7],[3,'posts']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_181_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_181_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_181=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_181=true;
var x=['./pages/venue/list/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_181_1()
var fE2B=_n('view')
var cF2B=_mz(z,'articleSearch',['bind:changelocation',0,'bind:search',1,'keyword',1],[],e,s,gg)
cF2B.rawAttr={"model:keyword":"{{keyword}}",};_(fE2B,cF2B)
var hG2B=_n('view')
_rz(z,hG2B,'class',3,e,s,gg)
var oH2B=_v()
_(hG2B,oH2B)
if(_oz(z,4,e,s,gg)){oH2B.wxVkey=1
var cI2B=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var oJ2B=_mz(z,'van-icon',['name',7,'size',1],[],e,s,gg)
_(cI2B,oJ2B)
_(oH2B,cI2B)
}
var lK2B=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var aL2B=_mz(z,'van-icon',['name',11,'size',1],[],e,s,gg)
_(lK2B,aL2B)
_(hG2B,lK2B)
oH2B.wxXCkey=1
oH2B.wxXCkey=3
_(fE2B,hG2B)
var tM2B=_n('view')
_rz(z,tM2B,'class',13,e,s,gg)
var eN2B=_mz(z,'van-popup',['bind:close',14,'customStyle',1,'overlayStyle',2,'position',3,'show',4],[],e,s,gg)
var bO2B=_mz(z,'van-tree-select',['activeId',19,'bind:click-item',1,'bind:click-nav',2,'contentActiveClass',3,'contentItemClass',4,'height',5,'items',6,'mainActiveClass',7,'mainActiveIndex',8,'mainItemClass',9],[],e,s,gg)
_(eN2B,bO2B)
_(tM2B,eN2B)
var oP2B=_mz(z,'van-popup',['bind:close',29,'customStyle',1,'overlayStyle',2,'position',3,'show',4],[],e,s,gg)
var xQ2B=_n('van-radio-group')
_rz(z,xQ2B,'value',34,e,s,gg)
var oR2B=_n('van-cell-group')
var fS2B=_v()
_(oR2B,fS2B)
var cT2B=function(oV2B,hU2B,cW2B,gg){
var lY2B=_mz(z,'van-cell',['clickable',-1,'bind:click',37,'customClass',1,'data-code',2,'data-name',3,'title',4],[],oV2B,hU2B,gg)
var aZ2B=_mz(z,'van-radio',['useIconSlot',-1,'name',42],[],oV2B,hU2B,gg)
_(lY2B,aZ2B)
_(cW2B,lY2B)
return cW2B
}
fS2B.wxXCkey=4
_2z(z,35,cT2B,e,s,gg,fS2B,'item','index','index')
_(xQ2B,oR2B)
_(oP2B,xQ2B)
_(tM2B,oP2B)
_(fE2B,tM2B)
var t12B=_mz(z,'scroll-view',['scrollY',-1,'bind:scrolltolower',43,'bindscroll',1,'class',2,'showScrollbar',3,'style',4,'type',5],[],e,s,gg)
var e22B=_v()
_(t12B,e22B)
if(_oz(z,49,e,s,gg)){e22B.wxVkey=1
var o62B=_v()
_(e22B,o62B)
var f72B=function(h92B,c82B,o02B,gg){
var oB3B=_mz(z,'venue-item',['bind:tap',52,'class',1,'data-item',2,'profile',3],[],h92B,c82B,gg)
_(o02B,oB3B)
return o02B
}
o62B.wxXCkey=4
_2z(z,50,f72B,e,s,gg,o62B,'item','index','userId')
}
var b32B=_v()
_(t12B,b32B)
if(_oz(z,56,e,s,gg)){b32B.wxVkey=1
}
var o42B=_v()
_(t12B,o42B)
if(_oz(z,57,e,s,gg)){o42B.wxVkey=1
}
var x52B=_v()
_(t12B,x52B)
if(_oz(z,58,e,s,gg)){x52B.wxVkey=1
}
e22B.wxXCkey=1
e22B.wxXCkey=3
b32B.wxXCkey=1
o42B.wxXCkey=1
x52B.wxXCkey=1
_(fE2B,t12B)
_(r,fE2B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_181";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_181();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/venue/list/list.wxml'] = [$gwx_XC_181, './pages/venue/list/list.wxml'];else __wxAppCode__['pages/venue/list/list.wxml'] = $gwx_XC_181( './pages/venue/list/list.wxml' );
	;__wxRoute = "pages/venue/list/list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/venue/list/list.js";define("pages/venue/list/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/toConsumableArray"),e=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("@/request/generic-server"),i=require("@/request/venue-server"),n=require("@/request/coach-server"),o=(require("@/utils/validators"),require("@/common/openCustomerServiceChat")),r=wx.getSystemInfoSync().screenWidth,s=require("../../../config/env").IMG_URL,d=[{width:3,height:4,imageRatio:3/4},{width:4,height:3,imageRatio:4/3}];Page({data:{IMG_URL:s,pageNum:0,pageSize:6,loading:!1,finished:!1,padding:10,nodeItemWidth:(r-20-10)/2,navBackground:"rgba(255, 255, 255, 0)",navInputBackground:"rgba(255, 255, 255, 0.25)",posts:[],keyword:"",filterPopup:!1,areaSelectionPopup:!1,filterItem:[],mainActiveIndex:0,secondCategoriesId:null,thirdlyCategoriesIds:[],categoryId3:null,cateName:"全部分类",areaName:"区域",searType:2,cityCode:"",teachingDistricts:[],selectedDistrictCode:null,selectedDistrictName:"",cityAreaData:[],longitude:"",latitude:""},onLoad:function(t){var e=t.keyword;this.setData({keyword:e||""});var a=wx.getStorageSync("SELECTED_CITY_KEY");this.setData({cityCode:a.adcode}),a.adcode&&this.getCityAreaData(),this.getSportClass(),this.loadNextPage();var i=Math.floor(Math.random()*d.length),n=d[i];console.log(n,"ratio")},onSearchType:function(t){this.setData({searType:t.target.dataset.type,posts:[],loading:!1,finished:!1,pageNum:0}),this.loadNextPage()},handleChangeLocation:function(t){var e=t.detail.adcode;this.setData({selectedDistrictCode:null,cityCode:e,posts:[],county:"",loading:!1,finished:!1,pageNum:0}),this.loadNextPage(),this.getCityAreaData()},getLocation:function(){var t=this,e=wx.getLocation("LOCATION")||{};this.setData({longitude:e.longitude,latitude:e.latitude}),wx.getLocation({type:"wgs84",success:function(e){var a=e.longitude,i=e.latitude;t.setData({longitude:a,latitude:i})},fail:function(){}})},getCityAreaData:function(){var t=this,e={code:this.data.cityCode};(0,n.reqGetAreaData)(e).then((function(e){var a=e.data;a.unshift({district:"",districtName:"全部",type:""}),t.setData({cityAreaData:a})}))},onAreaClick:function(t){var e=t.currentTarget.dataset,a=e.name,i=e.code;this.onCloseAreaSelectionPopup(),this.setData({selectedDistrictCode:i,selectedDistrictName:a,posts:[],loading:!1,finished:!1,pageNum:0}),this.loadNextPage()},getSportClass:function(){var t=this;(0,a.reqSportsClassify)().then((function(e){var a=t.data.filterItem;e.data.forEach((function(t,e){var i=t.id,n=t.parentId,o=t.name,r=t.subCategoriesListVOS,s={id:i,parentId:n,text:o,children:[]};(void 0===r?[]:r).forEach((function(t){s.children.push({id:t.id,parentId:i,parentName:o,text:t.name})})),s.children.unshift({id:null,text:"全部",parentId:i,parentName:o}),a.unshift(s)})),a.unshift({id:null,text:"全部分类",children:[{id:null,text:"全部分类",parentId:null,parentName:"全部分类"}]}),t.setData({filterItem:a})}))},onOpenCustomerServiceChat:function(){(0,o.openCustomerServiceChat)()},goToCoachDetail:function(t){var e=t.currentTarget.dataset.item;console.log(e),wx.navigateTo({url:"/pages/venue/detail/detail?id="+e.id})},onClickNav:function(t){var e=t.detail,a=void 0===e?{}:e,i=this.data.filterItem;this.setData({mainActiveIndex:a.index||0,secondCategoriesId:i[a.index].id,thirdlyCategoriesIds:[]})},onClickItem:function(t){var e=t.detail,a=void 0===e?{}:e,i=a.id,n=a.text,o=a.parentName,r=[i],s=a.parentId,d=n;"全部"===n&&(d=o),this.setData({secondCategoriesId:s,thirdlyCategoriesIds:r,categoryId3:i,cateName:d,filterPopup:!1,posts:[],loading:!1,finished:!1,pageNum:0}),this.loadNextPage()},toggleFilterPopup:function(){this.setData({filterPopup:!this.data.filterPopup})},toggleAreaPopup:function(){this.setData({areaSelectionPopup:!this.data.areaSelectionPopup})},onCloseFilterPopup:function(){this.setData({filterPopup:!1})},onCloseAreaSelectionPopup:function(){this.setData({areaSelectionPopup:!1})},onSearchTap:function(){var t=this.data.keyword;t&&(this.addToHistory(t),this.search(t))},onPostTap:function(t){var e=t.currentTarget.dataset.index,a=this.data.posts[e];1===a.type&&wx.navigateTo({url:"/pages/article/article?id="+a.teachingId}),2===a.type&&wx.navigateTo({url:"/pages/video/video?id="+a.teachingId})},loadNextPage:function(){var a=this;if(!this.data.loading&&!this.data.finished){var n=this.data,o=n.pageNum,r=n.pageSize,s=n.cityCode,c=n.secondCategoriesId,u=n.thirdlyCategoriesIds;o+=1;var l=wx.getStorageSync("LOCATION")||{},h={nameLikeSearch:this.data.keyword,userLon:l.longitude,userLat:l.latitude,county:this.data.selectedDistrictCode,secondCategoriesId:c,city:s||null,pageNum:o,pageSize:r};this.data.thirdlyCategoriesIds[0]&&(h.thirdlyCategoriesIds=u),this.setData({pageNum:o}),this.requestWithLoading((0,i.reqVenuesList)(h)).then((function(i){if(0===i.code){var n=[];i.data&&i.data.records&&(n=i.data.records);var o=0===n.length||n.length<r;i.data.records.forEach((function(t){t.imageUrls=a.imgUrl(t.imageUrls)})),console.log(o,"finished");for(var s=0;s<n.length;s++){var c=Math.floor(Math.random()*d.length),u=d[c];n[s]=e(e({},n[s]),u)}a.setData({posts:[].concat(t(a.data.posts),t(n)),loading:!1,finished:o})}}))}},requestWithLoading:function(t){var e=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:100,i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:400,n=function(t){return new Promise((function(e){return setTimeout(e,t)}))},o=function(t){return new Promise((function(e,a){return setTimeout((function(){return a("timeout")}),t)}))};return new Promise((function(r){Promise.race([o(a),t]).then(r).catch((function(a){throw"timeout"===a&&(e.setData({loading:!0}),Promise.all([n(i),t]).then((function(t){r(t[1])})).finally((function(){e.setData({loading:!1})}))),a}))}))},onOpenAreaSelectionPopup:function(){this.setData({areaSelectionPopup:!0})},imgUrl:function(t){var e="";if("string"==typeof t&&""!==t)if(t.includes("["))e=s+JSON.parse(t)[0];else{var a=t.split(",");e=s+a[0]}else e=t instanceof Array&&t.length>0?s+t[0]:"";return e},scroll:function(t){var e=t.detail.scrollTop,a=Math.min(e/282,1);e>=282?this.setData({navBackground:"#fff",navInputBackground:"#f7f7f7"}):this.setData({navBackground:"rgba(255, 255, 255, ".concat(a,")"),navInputBackground:"rgba(255, 255, 255, 0.25)"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/venue/list/list.js'});require("pages/venue/list/list.js");