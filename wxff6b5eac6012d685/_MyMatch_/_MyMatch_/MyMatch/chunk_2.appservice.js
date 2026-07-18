$gwx6_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_12 || [];
function gz$gwx6_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_12=true;
var x=['./MyMatch/pages/MyData/MyData.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/MyData/MyData.wxml'] = [$gwx6_XC_12, './MyMatch/pages/MyData/MyData.wxml'];else __wxAppCode__['MyMatch/pages/MyData/MyData.wxml'] = $gwx6_XC_12( './MyMatch/pages/MyData/MyData.wxml' );
	;__wxRoute = "MyMatch/pages/MyData/MyData";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/MyData/MyData.js";define("MyMatch/pages/MyData/MyData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/objectSpread2"),t=getApp(),d=require("../../../utils/util");Page({data:{startData:"",endData:"",openId:"",Datas:"",player:"",Member:"",clubId:""},bindPickerStartData:function(a){this.setData({startData:a.detail.value}),this.getMydata(this.data.Member.playerId,this.data.startData,this.data.endData)},bindPickerEndData:function(a){this.setData({endData:a.detail.value}),this.getMydata(this.data.Member.playerId,this.data.startData,this.data.endData)},bindMember:function(a){console.log(a.detail.value),this.setData({Member:this.data.player[a.detail.value]}),this.getMydata(this.data.Member.playerId,this.data.startData,this.data.endData)},getMydata:function(e,n,i){var s=this,r=this;n&&(n={kaishi:n}),i&&(i={jieshu:i}),e&&(e={playerId:e}),d.posts(t.globalData.url+"xqwl-club/api/info/mydata",a(a(a({openId:r.data.openId,clubId:r.data.clubId},n),i),e),(function(a){var t={danda:a.data.data.danda,dandaSL:a.data.data.dandaSL,dandaWin:a.data.data.dandaWin,myIn:a.data.data.myIn,shuangda:a.data.data.shuangda,shuangdaSL:a.data.data.shuangdaSL,shuangdaWin:a.data.data.shuangdaWin,zongchangci:a.data.data.zongchangci};r.setData({Datas:a.data.data.list[0],player:a.data.data.list1,playerData:t,Member:""==s.data.Member?a.data.data.list1[0]:s.data.Member})}))},onLoad:function(a){var t=wx.getStorageSync("openId");this.setData({openId:t,clubId:a.clubId}),function(a){var t=new Date,d=t.getFullYear(),e=t.getMonth()+1,n=t.getDate(),i=d+"-"+(e=e<10?"0"+e.toString():e)+"-"+n;t.setMonth(t.getMonth()-1);d=t.getFullYear(),e=t.getMonth()+1,n=t.getDate();var s=d+"-"+(e=e<10?"0"+e.toString():e)+"-"+n;a.setData({startData:s,endData:i})}(this),this.getMydata(1,this.data.startData,this.data.endData)},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/MyData/MyData.js'});require("MyMatch/pages/MyData/MyData.js");