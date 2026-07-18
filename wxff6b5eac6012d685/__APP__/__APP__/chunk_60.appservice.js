$gwx_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_57 || [];
function gz$gwx_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'noData']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_57=true;
var x=['./pages/search2/search2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_57_1()
var oZ9=_v()
_(r,oZ9)
if(_oz(z,0,e,s,gg)){oZ9.wxVkey=1
}
oZ9.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search2/search2.wxml'] = [$gwx_XC_57, './pages/search2/search2.wxml'];else __wxAppCode__['pages/search2/search2.wxml'] = $gwx_XC_57( './pages/search2/search2.wxml' );
	;__wxRoute = "pages/search2/search2";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search2/search2.js";define("pages/search2/search2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp(),t=require("../../utils/util");Page({data:{noData:!1,inputShowed:!0,inputValue:"",type:"",matchId:"",status:"",province:"",competitionType:[],phValue:"搜索",openId:"",clubList:"",my:"",clubId:""},TimeID:-1,serchs:function(a){var t=this;t.setData({inputValue:a.detail.value,clubList:[]}),clearTimeout(this.TimeID),this.TimeID=setTimeout((function(){console.log("11111"),t.serch()}),500)},serch:function(e){var n=this;n.setData({openId:wx.getStorageSync("openId")}),""!=n.data.inputValue&&("MY"===this.data.my?t.requestGet(a.globalData.url+"tp-base/api/profile/myClubInfo",{openId:n.data.openId,name:n.data.inputValue},(function(a){a.data.data?n.data.noData=!0:n.data.noData=!1,""!=a.data.data.records?n.setData({noData:!1}):n.setData({noData:!0}),n.setData({clubList:a.data.data})})):t.requestGet(a.globalData.url+"xqwl-club/api/activityInfo/page",{name:n.data.inputValue,clubId:n.data.clubId},(function(a){a.data.data.records?n.data.noData=!0:n.data.noData=!1,""!=a.data.data.records?n.setData({noData:!1}):n.setData({noData:!0}),n.setData({clubList:a.data.data.records})})))},clunHome:function(a){var t=a.currentTarget.dataset.id;wx.navigateTo({url:"/club/pages/ActivityManagement/ActivityManagement?id="+t})},onLoad:function(a){var t=wx.getStorageSync("openId");this.setData({openId:t}),a.clubId&&this.setData({clubId:a.clubId})},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/search2/search2.js'});require("pages/search2/search2.js");