$gwx8_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_6 || [];
function gz$gwx8_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,0]])
Z([3,'listIndex'])
Z([3,'listItem'])
Z([[7],[3,'list']])
Z(z[1])
Z([[6],[[7],[3,'listItem']],[3,'equipList']])
Z([3,'index'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'currentPrice']],[[6],[[7],[3,'item']],[3,'originPrice']]])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_6=true;
var x=['./cta/pages/miniEquip/miniEquip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_6_1()
var h1B=_v()
_(r,h1B)
if(_oz(z,0,e,s,gg)){h1B.wxVkey=1
}
var c3B=_v()
_(r,c3B)
var o4B=function(a6B,l5B,t7B,gg){
var b9B=_v()
_(t7B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_v()
_(fCC,hEC)
if(_oz(z,7,oBC,xAC,gg)){hEC.wxVkey=1
}
hEC.wxXCkey=1
return fCC
}
b9B.wxXCkey=2
_2z(z,5,o0B,a6B,l5B,gg,b9B,'item','index','index')
return t7B
}
c3B.wxXCkey=2
_2z(z,3,o4B,e,s,gg,c3B,'listItem','listIndex','listIndex')
var o2B=_v()
_(r,o2B)
if(_oz(z,8,e,s,gg)){o2B.wxVkey=1
}
h1B.wxXCkey=1
o2B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/miniEquip/miniEquip.wxml'] = [$gwx8_XC_6, './cta/pages/miniEquip/miniEquip.wxml'];else __wxAppCode__['cta/pages/miniEquip/miniEquip.wxml'] = $gwx8_XC_6( './cta/pages/miniEquip/miniEquip.wxml' );
	;__wxRoute = "cta/pages/miniEquip/miniEquip";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/miniEquip/miniEquip.js";define("cta/pages/miniEquip/miniEquip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util"),n=getApp();Page({data:{swiperCurrent:0,bannerList:[],list:[]},gotoLink:function(t){var n=t.currentTarget.dataset.url,e=t.currentTarget.dataset.id,i=t.currentTarget.dataset.path;a.gotoLink(n,"WXAPP",i,e)},swiperChange:function(t){this.setData({swiperCurrent:t.detail.current})},getBanner:function(){var t=this;a.requestGet(n.globalData.url+"tp-base/api/banner/tourBanner",{tournamentId:"MINI_EQUIPMENT"},(function(a){console.log("MINI_EQUIPMENT---getBanner--\x3e",a.data),200==a.data.code&&t.setData({bannerList:a.data.data})}))},getDataList:function(){var e=this;a.requestGet(n.globalData.url+"tp-base/api/equip-info/list",{},(function(a){console.log("当前获取商品的数据==》",a),200==a.data.code?e.setData({list:a.data.data}):t.showFaileAction(a.data.msg)}))},onLoad:function(t){this.getBanner(),this.getDataList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/miniEquip/miniEquip.js'});require("cta/pages/miniEquip/miniEquip.js");