$gwx5_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_15 || [];
function gz$gwx5_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrolltolower'])
Z([3,'list-scroll'])
Z([[7],[3,'list']])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'selectIndex',[[7],[3,'selectIndex']]]])
Z([3,'tmpl_7'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_15=true;
var x=['./package/pages/chezhan/image/list.wxml','../tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_15_1()
var o2C=e_[x[0]].i
_ai(o2C,x[1],e_,x[0],1,2)
var x3C=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',0,'class',1],[],e,s,gg)
var o4C=_v()
_(x3C,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_v()
_(o8C,o0C)
var lAD=_oz(z,4,h7C,c6C,gg)
var aBD=_gd(x[0],lAD,e_,d_)
if(aBD){
var tCD=_1z(z,3,h7C,c6C,gg) || {}
var cur_globalf=gg.f
o0C.wxXCkey=3
aBD(tCD,tCD,o0C,gg)
gg.f=cur_globalf
}
else _w(lAD,x[0],1,170)
return o8C
}
o4C.wxXCkey=2
_2z(z,2,f5C,e,s,gg,o4C,'item','index','')
_(r,x3C)
o2C.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/chezhan/image/list.wxml'] = [$gwx5_XC_15, './package/pages/chezhan/image/list.wxml'];else __wxAppCode__['package/pages/chezhan/image/list.wxml'] = $gwx5_XC_15( './package/pages/chezhan/image/list.wxml' );
	;__wxRoute = "package/pages/chezhan/image/list";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/chezhan/image/list.js";define("package/pages/chezhan/image/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../requests/request"),a=require("../../../../utils/util.js");Page({data:{pageid:"",list:[]},onLoad:function(){this.getAutoShowPicList()},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/chezhan/image/list"})},getAutoShowPicList:function(){var i=this,s={data:{pageid:this.data.pageid}};e.getAutoShowPicList(s).then((function(e){var a=e.result.result.list,s=!1;0==(a=a.map((function(e,a){return t(t({},e),{},{seriesid:e.seriesIds[0]})}))).length&&(s=!0),a=i.data.list.concat(a),i.setData({list:a,pageid:e.result.result.pageId,lowerbusy:s}),wx.stopPullDownRefresh()})).catch((function(t){a.error(t),i.showToast({title:"加载失败"})}))},scrolltolower:function(){this.data.lowerbusy||(this.setData({lowerbusy:!0}),this.getAutoShowPicList())},tapImage:function(t){var e=t.currentTarget.dataset,a=e.seriesid,i=e.name;wx.navigateTo({url:"/car-package/pages/pic/list/index?seriesid=".concat(a,"&seriesname=").concat(i)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/chezhan/image/list.js'});require("package/pages/chezhan/image/list.js");