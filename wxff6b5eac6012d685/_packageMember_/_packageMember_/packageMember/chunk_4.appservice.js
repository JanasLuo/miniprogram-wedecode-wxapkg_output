$gwx15_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_4 || [];
function gz$gwx15_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'item_fen'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'ascredit']],[1,'0']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'ascredit']],[1,'1']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_4=true;
var x=['./packageMember/pages/creditStatement/creditStatement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_4_1()
var c8=_v()
_(r,c8)
if(_oz(z,0,e,s,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
var o0=function(oBB,cAB,lCB,gg){
var tEB=_n('view')
_rz(z,tEB,'class',3,oBB,cAB,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,4,oBB,cAB,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,5,oBB,cAB,gg)){bGB.wxVkey=1
}
eFB.wxXCkey=1
bGB.wxXCkey=1
_(lCB,tEB)
return lCB
}
h9.wxXCkey=2
_2z(z,1,o0,e,s,gg,h9,'item','index','index')
}
else{c8.wxVkey=2
}
c8.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageMember/pages/creditStatement/creditStatement.wxml'] = [$gwx15_XC_4, './packageMember/pages/creditStatement/creditStatement.wxml'];else __wxAppCode__['packageMember/pages/creditStatement/creditStatement.wxml'] = $gwx15_XC_4( './packageMember/pages/creditStatement/creditStatement.wxml' );
	;__wxRoute = "packageMember/pages/creditStatement/creditStatement";__wxRouteBegin = true;__wxAppCurrentFile__="packageMember/pages/creditStatement/creditStatement.js";define("packageMember/pages/creditStatement/creditStatement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp(),t=require("../../../utils/util");Page({data:{current:1,list:[],hasMoreData:!0},getDataList:function(){var e=wx.getStorageSync("openId"),s=this;t.requestGet(a.globalData.url+"tp-base/api/bladeintegradetail/list1",{belongsId:e,current:s.data.current,size:20},(function(a){if(console.log("westson-----\x3e>>",a),200==a.data.code){var t=a.data.data.records;1==s.data.current&&(s.data.list=[]);var e=s.data.list.concat(t);s.setData({list:e}),a.data.data.current===a.data.data.pages?s.data.hasMoreData=!1:a.data.data.current<a.data.data.pages&&(s.data.hasMoreData=!0)}else s.setData({noData:"暂无明细"})}))},onLoad:function(a){this.getDataList()},onShow:function(){},onReachBottom:function(){console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.data.hasMoreData&&(this.data.current++,this.getDataList())}});
},{isPage:true,isComponent:true,currentFile:'packageMember/pages/creditStatement/creditStatement.js'});require("packageMember/pages/creditStatement/creditStatement.js");