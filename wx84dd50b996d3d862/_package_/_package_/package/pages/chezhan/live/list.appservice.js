$gwx5_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_16 || [];
function gz$gwx5_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrolltolower'])
Z([3,'list-scroll'])
Z([[7],[3,'list']])
Z([[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'tmpl_6'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_16=true;
var x=['./package/pages/chezhan/live/list.wxml','../tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_16_1()
var bED=e_[x[0]].i
_ai(bED,x[1],e_,x[0],1,2)
var oFD=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',0,'class',1],[],e,s,gg)
var xGD=_v()
_(oFD,xGD)
var oHD=function(cJD,fID,hKD,gg){
var cMD=_v()
_(hKD,cMD)
var oND=_oz(z,4,cJD,fID,gg)
var lOD=_gd(x[0],oND,e_,d_)
if(lOD){
var aPD=_1z(z,3,cJD,fID,gg) || {}
var cur_globalf=gg.f
cMD.wxXCkey=3
lOD(aPD,aPD,cMD,gg)
gg.f=cur_globalf
}
else _w(oND,x[0],1,170)
return hKD
}
xGD.wxXCkey=2
_2z(z,2,oHD,e,s,gg,xGD,'item','index','')
_(r,oFD)
bED.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/chezhan/live/list.wxml'] = [$gwx5_XC_16, './package/pages/chezhan/live/list.wxml'];else __wxAppCode__['package/pages/chezhan/live/list.wxml'] = $gwx5_XC_16( './package/pages/chezhan/live/list.wxml' );
	;__wxRoute = "package/pages/chezhan/live/list";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/chezhan/live/list.js";define("package/pages/chezhan/live/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../requests/request"),i=require("../../../../utils/util.js");Page({data:{pageid:"",list:[]},onLoad:function(){getApp().ah_stat().Page.init(),this.getAutoShowLiveList()},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/chezhan/live/list"})},getAutoShowLiveList:function(){var a=this,s={data:{pageid:this.data.pageid}};e.getAutoShowLiveList(s).then((function(e){var s={0:"预告",1:"直播中",2:"重播",3:"暂停"},r=e.result.list,o=!1;0==(r=r.map((function(e,a){return e.livestarttime=new Date(e.createTime),t(t({},e),{},{liveType:s[e.live_livePublishStatus],live_startTime:i.formatDay(e.livestarttime)})}))).length&&(o=!0),r=a.data.list.concat(r),a.setData({list:r,pageid:e.result.pageId,lowerbusy:o}),wx.stopPullDownRefresh()})).catch((function(t){i.error(t),a.showToast({title:"加载失败"})}))},scrolltolower:function(){this.data.lowerbusy||(this.setData({lowerbusy:!0}),this.getAutoShowLiveList())},tapLive:function(t){var e=t.currentTarget.dataset.id;wx.navigateTo({url:"/view/home/live/show?id=".concat(e)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/chezhan/live/list.js'});require("package/pages/chezhan/live/list.js");