$gwx77_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx77_XC_2 || [];
function gz$gwx77_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx77_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx77_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx77_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleGoH5Page'])
Z([3,'modal-content'])
Z([3,'picture'])
Z([[7],[3,'imgUrl']])
Z([[7],[3,'totalSeconds']])
})(__WXML_GLOBAL__.ops_cached.$gwx77_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx77_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx77_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx77_XC_2=true;
var x=['./growth/pages/mid/components/exit-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx77_XC_2_1()
var hG=_mz(z,'view',['catch:tap',0,'class',1],[],e,s,gg)
var cI=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,4,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx77_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx77_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['growth/pages/mid/components/exit-dialog/index.wxml'] = [$gwx77_XC_2, './growth/pages/mid/components/exit-dialog/index.wxml'];else __wxAppCode__['growth/pages/mid/components/exit-dialog/index.wxml'] = $gwx77_XC_2( './growth/pages/mid/components/exit-dialog/index.wxml' );
	;__wxRoute = "growth/pages/mid/components/exit-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="growth/pages/mid/components/exit-dialog/index.js";define("growth/pages/mid/components/exit-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../modules/lx.js");Component({properties:{imgUrl:{type:String,value:""},productName:{type:String,value:""},originPrice:{type:String,value:""},discountPrice:{type:String,value:""},totalDiscountPrice:{type:String,value:""},cidInfo:{type:Object,value:{}}},data:{countdown:"00:30:00",timer:null,totalSeconds:1800},lifetimes:{ready:function(){this.lxReportMv(),this.startCountdown()},detached:function(){clearInterval(this.data.timer)}},methods:{lxReportMv:function(){var i=this.data.cidInfo,e=i.poi_id_str,n=i.spu_id,a=i.sku_id;t.lxUtils.moduleView("b_waimai_whxlnsxq_mv",{poi_id:e,sku_id:a,spu_id:n}),t.lxUtils.moduleView("b_waimai_sd3mxpd0_mv",{poi_id:e,sku_id:a,spu_id:n})},handlePrevent:function(){},handleGoH5Page:function(){this.triggerEvent("handleGoH5Page")},onClickExitDialogInfo:function(){this.triggerEvent("onClickExitDialogInfo","noCouponDialog")},startCountdown:function(){var t=1800,i=this;this.data.timer=setInterval((function(){if(t<=0)clearInterval(i.data.timer);else{var e=Math.floor(t/3600),n=Math.floor(t%3600/60),a=t%60,o="".concat(String(e).padStart(2,"0"),":").concat(String(n).padStart(2,"0"),":").concat(String(a).padStart(2,"0"));i.setData({countdown:o}),t--,i.setData({totalSeconds:t})}}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'growth/pages/mid/components/exit-dialog/index.js'});require("growth/pages/mid/components/exit-dialog/index.js");