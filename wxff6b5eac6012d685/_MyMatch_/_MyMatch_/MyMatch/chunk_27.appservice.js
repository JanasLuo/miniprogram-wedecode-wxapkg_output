$gwx6_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_20 || [];
function gz$gwx6_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touchmove'])
Z([3,'searchContainer'])
Z([a,[3,'height:'],[[2,'-'],[[2,'-'],[[7],[3,'screenHight']],[[7],[3,'statusBarHeight']]],[1,80]],[3,'rpx;']])
Z([[2,'>'],[[6],[[7],[3,'filteredList']],[3,'length']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'filteredList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_20=true;
var x=['./MyMatch/pages/tournamentStadiumList/tournamentStadiumList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_20_1()
var aDI=_mz(z,'view',['catchtouchmove',0,'class',1,'style',1],[],e,s,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,3,e,s,gg)){tEI.wxVkey=1
}
var eFI=_v()
_(aDI,eFI)
if(_oz(z,4,e,s,gg)){eFI.wxVkey=1
}
tEI.wxXCkey=1
eFI.wxXCkey=1
_(r,aDI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/tournamentStadiumList/tournamentStadiumList.wxml'] = [$gwx6_XC_20, './MyMatch/pages/tournamentStadiumList/tournamentStadiumList.wxml'];else __wxAppCode__['MyMatch/pages/tournamentStadiumList/tournamentStadiumList.wxml'] = $gwx6_XC_20( './MyMatch/pages/tournamentStadiumList/tournamentStadiumList.wxml' );
	;__wxRoute = "MyMatch/pages/tournamentStadiumList/tournamentStadiumList";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/tournamentStadiumList/tournamentStadiumList.js";define("MyMatch/pages/tournamentStadiumList/tournamentStadiumList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../utils/fdUtil");var t=require("../../../utils/util");Page({data:{name:"",latitude:"",longitude:"",province:"",city:"",areaShow:"选择城市",isSelAllCity:!0,stadiumList:[]},allCityBtnAction:function(){this.setData({isSelAllCity:!0,areaShow:"选择城市",province:"",city:"",stadiumList:[]}),this.getStadiumList()},changeArea:function(t){console.log(t.detail.value);var a=t.detail.value,i=a[0],e="";a.length>=2&&(e=a[1]),this.setData({areaShow:i+e,province:i,city:e,isSelAllCity:!1,stadiumList:[]}),this.getStadiumList()},getSearch:function(t){var a=t.detail.value;this.setData({searchText:a}),this.getStadiumList()},getStadiumList:function(){var a={keywords:this.data.searchText?this.data.searchText:"",latitude:this.data.latitude,longitude:this.data.longitude,province:this.data.province,city:this.data.city};console.log("=====>>>>",a);var i=this;t.requestGet(getApp().globalData.wqjUrl+"client/stadiums/getStadiumsListByWQJ",a,(function(t){200==t.data.code&&i.setData({stadiumList:t.data.data,filteredList:t.data.data})}))},gotoStadiums:function(){t.gotoLink("#小程序://网球记场馆/sqyHTT6XtlFSm1e","WXAPP","场馆预定","venue")},selItemAction:function(t){var a=t.currentTarget.dataset.dict;a.province=this.data.province,a.city=this.data.city,this.getOpenerEventChannel().emit("acceptDataFromStadiumList",{data:a}),wx.navigateBack()},onLoad:function(t){console.log("==============>>>>",getApp().globalData),getApp().globalData.latitude&&this.setData({latitude:getApp().globalData.latitude,longitude:getApp().globalData.longitude}),t.province&&this.setData({areaShow:t.province+t.city,province:t.province,city:t.city}),this.getStadiumList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/tournamentStadiumList/tournamentStadiumList.js'});require("MyMatch/pages/tournamentStadiumList/tournamentStadiumList.js");