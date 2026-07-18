$gwx13_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_1 || [];
function gz$gwx13_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_1=true;
var x=['./packageGuessing/pages/betRecord/betRecord.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageGuessing/pages/betRecord/betRecord.wxml'] = [$gwx13_XC_1, './packageGuessing/pages/betRecord/betRecord.wxml'];else __wxAppCode__['packageGuessing/pages/betRecord/betRecord.wxml'] = $gwx13_XC_1( './packageGuessing/pages/betRecord/betRecord.wxml' );
	;__wxRoute = "packageGuessing/pages/betRecord/betRecord";__wxRouteBegin = true;__wxAppCurrentFile__="packageGuessing/pages/betRecord/betRecord.js";define("packageGuessing/pages/betRecord/betRecord.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{iteminfos:[{id:1,name:"投注项目1"},{id:2,name:"投注项目2"}],testList:[{level:"用户头像"},{level:"用户头像"},{level:"用户头像"}],hasMoreData:!1,index:0,current:1},itemTap:function(t){var a=this.data.iteminfos[t.target.dataset.index];this.setData({itemId:a.id,current:1,index:t.target.dataset.index}),this.getList(1)},onLoad:function(t){var a=t.tournamentId,e=t.itemId,n=JSON.parse(t.iteminfos);if(n&&n.length>0)for(var i=0;i<n.length;i++)if(e==n[i].id){this.setData({index:i});break}this.setData({tournamentId:a,itemId:e,iteminfos:n}),this.getList(1)},getList:function(e){var n=this;null==e&&(e=n.data.current),this.setData({matchLoading:!0}),a.requestGet(t.globalData.url+"tp-base/api/guessingconfig/getItemList",{tournamentId:n.data.tournamentId,isHis:n.data.isHis},(function(t){console.log("iteminfos",t.data.data),"[]"!=JSON.stringify(t.data.data)&&n.setData({iteminfos:t.data.data})})),a.requestGet(t.globalData.url+"tp-base/api/guessingbetrecord/list",{itemId:n.data.itemId,tournamentId:n.data.tournamentId,current:e,size:10},(function(t){console.log("res=",t),400==t.data.code||function(t,a){var e=a.data.data.records;console.log("pageUtil");var n=t.data.teams,i=t.data.current?t.data.current:1,d=!0;1===t.data.current&&(n=[]);var s=e;if("{}"!=JSON.stringify(a.data.data)&&(a.data.data.current===a.data.data.pages?(d=!1,i=a.data.data.current):a.data.data.current<a.data.data.pages&&(d=!0,i=a.data.data.current+1)),"[]"!=JSON.stringify(s))for(var r=0;r<s.length;r++)for(var o=0;o<n.length;o++)if(s[r].id===n[o].id){n.splice(o,1);break}n=n.concat(s),t.data.hasMoreData=d,t.setData({current:i,teams:n})}(n,t),n.setData({matchLoading:!1})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.data.hasMoreData&&this.getList()},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageGuessing/pages/betRecord/betRecord.js'});require("packageGuessing/pages/betRecord/betRecord.js");