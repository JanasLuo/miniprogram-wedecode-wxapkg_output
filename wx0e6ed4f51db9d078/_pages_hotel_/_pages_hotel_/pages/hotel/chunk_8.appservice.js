$gwx20_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_30 || [];
function gz$gwx20_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([[7],[3,'showNoticeLayer']])
Z([3,'closeLayer'])
Z(z[2])
Z([3,'知道了'])
Z([3,'出行提醒'])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_30=true;
var x=['./pages/hotel/components/emegencynotice/emegencynotice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_30_1()
var oBNB=_v()
_(r,oBNB)
if(_oz(z,0,e,s,gg)){oBNB.wxVkey=1
}
var xCNB=_v()
_(r,xCNB)
if(_oz(z,1,e,s,gg)){xCNB.wxVkey=1
var oDNB=_mz(z,'common-layer',['bind:closeLayer',2,'bind:confirm',1,'confirmButtonText',2,'title',3],[],e,s,gg)
_(xCNB,oDNB)
}
oBNB.wxXCkey=1
xCNB.wxXCkey=1
xCNB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotel/components/emegencynotice/emegencynotice.wxml'] = [$gwx20_XC_30, './pages/hotel/components/emegencynotice/emegencynotice.wxml'];else __wxAppCode__['pages/hotel/components/emegencynotice/emegencynotice.wxml'] = $gwx20_XC_30( './pages/hotel/components/emegencynotice/emegencynotice.wxml' );
	;__wxRoute = "pages/hotel/components/emegencynotice/emegencynotice";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotel/components/emegencynotice/emegencynotice.js";define("pages/hotel/components/emegencynotice/emegencynotice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("./emegencynoticerest.js"));Component({properties:{page:String,cityId:{type:Number,observer:"cityChange"},orderId:Number},externalClasses:["warp-class","inner","lmask"],data:{display:!1,showNoticeLayer:!1},attached:function(){this.innitial=!0,this.cityChange()},ready:function(){},innitial:!1,methods:{close:function(e){wx.j("2lH"),this.setData({display:!1}),this.triggerEvent("hasEmegencyNotice",!1)},closeLayer:function(e){wx.j("oXq"),this.setData({showNoticeLayer:!1})},showLayer:function(e){wx.j("nz7"),this.setData({showNoticeLayer:!0})},cityChange:function(e,t){wx.j("MJ2"),this.innitial&&(this.setData({display:!1}),this.getInfo(e))},getInfo:function(t){var i=this;if(wx.j("1XA"),(t=t||this.data.cityId)>0){var a=this.data,n=a.page,s=a.orderId;e.default.doRequest({page:n,cityId:t,orderId:s},(function(e){wx.j("Qfl"),e&&e.title?(i.setData({info:e,display:!0}),i.triggerEvent("hasEmegencyNotice",!0)):i.triggerEvent("hasEmegencyNotice",!1)}))}},noop:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotel/components/emegencynotice/emegencynotice.js'});require("pages/hotel/components/emegencynotice/emegencynotice.js");