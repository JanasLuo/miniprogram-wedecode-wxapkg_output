$gwx5_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_1 || [];
function gz$gwx5_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'del']],[1,'0']])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_1=true;
var x=['./MyPictur/pages/binding/binding.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
var oD=_v()
_(r,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,1,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,0,fE,e,s,gg,oD,'item','index','')
var xC=_v()
_(r,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyPictur/pages/binding/binding.wxml'] = [$gwx5_XC_1, './MyPictur/pages/binding/binding.wxml'];else __wxAppCode__['MyPictur/pages/binding/binding.wxml'] = $gwx5_XC_1( './MyPictur/pages/binding/binding.wxml' );
	;__wxRoute = "MyPictur/pages/binding/binding";__wxRouteBegin = true;__wxAppCurrentFile__="MyPictur/pages/binding/binding.js";define("MyPictur/pages/binding/binding.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../../utils/util");Page({data:{list:[],openId:wx.getStorageSync("openId")},unbind:function(a){var n=this,i=a.currentTarget.dataset.id;wx.showModal({title:"解除绑定",content:"是否解除绑定，解除绑定后也将解除该选手的数据绑定。",success:function(a){a.confirm&&e.posts(t.globalData.url+"tp-base/api/profile/updateRemoveBinding",{recordId:i},(function(t){n.getSelectPlayersBinding()}))}})},onLoad:function(t){this.getSelectPlayersBinding()},getSelectPlayersBinding:function(a){var n=this;wx.showLoading({title:"加载中"}),console.log("step1"),e.posts(t.globalData.url+"tp-base/api/profile/selectPlayersBinding",{openId:this.data.openId},(function(t){console.log(" res",t);var e=t.data.data;""!=e||n.setData({noData:"暂无绑定选手"}),wx.hideLoading(),n.setData({lists:t.data.data,list:e})}))},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyPictur/pages/binding/binding.js'});require("MyPictur/pages/binding/binding.js");