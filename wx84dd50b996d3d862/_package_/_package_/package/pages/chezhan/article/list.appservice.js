$gwx5_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_14 || [];
function gz$gwx5_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrolltolower'])
Z([3,'list-scroll'])
Z([[7],[3,'list']])
Z([[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z([a,[3,'tmpl_'],[[6],[[7],[3,'item']],[3,'tmpltype']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_14=true;
var x=['./package/pages/chezhan/article/list.wxml','../tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_14_1()
var xOC=e_[x[0]].i
_ai(xOC,x[1],e_,x[0],1,2)
var oPC=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',0,'class',1],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_v()
_(cUC,lWC)
var aXC=_oz(z,4,oTC,hSC,gg)
var tYC=_gd(x[0],aXC,e_,d_)
if(tYC){
var eZC=_1z(z,3,oTC,hSC,gg) || {}
var cur_globalf=gg.f
lWC.wxXCkey=3
tYC(eZC,eZC,lWC,gg)
gg.f=cur_globalf
}
else _w(aXC,x[0],1,170)
return cUC
}
fQC.wxXCkey=2
_2z(z,2,cRC,e,s,gg,fQC,'item','index','')
_(r,oPC)
xOC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/chezhan/article/list.wxml'] = [$gwx5_XC_14, './package/pages/chezhan/article/list.wxml'];else __wxAppCode__['package/pages/chezhan/article/list.wxml'] = $gwx5_XC_14( './package/pages/chezhan/article/list.wxml' );
	;__wxRoute = "package/pages/chezhan/article/list";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/chezhan/article/list.js";define("package/pages/chezhan/article/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../requests/request");Page({data:{pageid:"",list:[]},onLoad:function(){getApp().ah_stat().Page.init(),this.getAutoShowArticle()},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/chezhan/article/list"})},getAutoShowArticle:function(){var a=this,i={data:{pageid:this.data.pageid}};e.getAutoShowArticle(i).then((function(e){var i=e.result.items;i=i.map((function(e,a){return t(t({},e),{},{tmpltype:e.image.length>1?1:0})})),i=a.data.list.concat(i),a.setData({list:i,pageid:e.result.pageId});var r=!1;0==i.length&&(r=!0),a.setData({lowerbusy:r}),wx.stopPullDownRefresh()})).catch((function(t){util.error(t),a.showToast({title:"加载失败"})}))},scrolltolower:function(){this.data.lowerbusy||(this.setData({lowerbusy:!0}),this.getAutoShowArticle())},tapNews:function(t){var e=t.currentTarget.dataset.id?t.currentTarget.dataset:t.detail.target.dataset,a=e.id,i=e.type;t.detail.formId;wx.navigateTo({url:"/view/article/show?articleid=".concat(a,"&type=").concat(i)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/chezhan/article/list.js'});require("package/pages/chezhan/article/list.js");