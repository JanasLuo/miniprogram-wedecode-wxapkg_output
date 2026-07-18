$gwx37_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_0 || [];
function gz$gwx37_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'img_outer '],[[2,'?:'],[[7],[3,'disableTouch']],[1,'forbiddenScroll'],[1,'']]])
Z([[7],[3,'ready']])
Z([3,'target_box hide'])
Z([[6],[[7],[3,'extraImgInfo']],[3,'showHeight']])
Z([[6],[[7],[3,'extraImgInfo']],[3,'showWidth']])
Z([3,'movableArea'])
Z([a,[3,'height: '],z[3],[3,'px']])
Z([[7],[3,'disableTouch']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_0=true;
var x=['./pages/search_photo/components/img-rect/imgRect.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_0_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
}
var fE=_mz(z,'view',['class',2,'data-height',1,'data-width',2,'id',3,'style',4],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,8,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
oD.wxXCkey=1
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search_photo/components/img-rect/imgRect.wxml'] = [$gwx37_XC_0, './pages/search_photo/components/img-rect/imgRect.wxml'];else __wxAppCode__['pages/search_photo/components/img-rect/imgRect.wxml'] = $gwx37_XC_0( './pages/search_photo/components/img-rect/imgRect.wxml' );
	;__wxRoute = "pages/search_photo/components/img-rect/imgRect";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search_photo/components/img-rect/imgRect.js";define("pages/search_photo/components/img-rect/imgRect.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component"),e=getApp().systemInfo.screenWidth;new t.JDComponent({properties:{imgData:{type:Object,value:{filepath:null,width:null,height:null}},realRect:{type:Object,value:{bottom:null,left:null,right:null,top:null,isUserRectangle:0}},disableTouch:{type:Boolean,value:!1}},data:{ready:!1,cornerClsList:["left-top","top-right","right-bottom"," bottom-left"],extraImgInfo:{rate:1,showWidth:null,showHeight:null}},lifetimes:{attached:function(){this.init(),this.setData({ready:!0})}},methods:{init:function(){var t=this.data.imgData,i=t.width,n=t.height,a=i/e;this.setData({extraImgInfo:{rate:a,showWidth:e,showHeight:n/a}})},_wxs_onRectReady:function(){this.triggerEvent("onReady")},_wxs_triggerBodyRectChange:function(t){this.triggerEvent("onBodyRectChange",t)}}});
},{isPage:false,isComponent:true,currentFile:'pages/search_photo/components/img-rect/imgRect.js'});require("pages/search_photo/components/img-rect/imgRect.js");