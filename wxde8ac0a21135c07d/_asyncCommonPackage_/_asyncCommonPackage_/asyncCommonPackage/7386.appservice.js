$gwx42_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_37 || [];
function gz$gwx42_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'b_youxuan_9dsee4uf_mv'])
Z([3,'onMvReport'])
Z([[8],'sku_id',[[2,'||'],[[6],[[7],[3,'unifiedPropagandaData']],[3,'skuId']],[1,'-999']]])
Z([[7],[3,'showPop']])
Z([3,'togglePopFn'])
Z([[2,'||'],[[7],[3,'isShowIpxBar']],[[7],[3,'isCustomTab']]])
Z(z[3])
Z([[7],[3,'unifiedPropagandaData']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_37=true;
var x=['./asyncCommonPackage/7386.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_37_1()
var oLU=_mz(z,'gfdd',['bid',0,'bindmvReport',1,'lxParams',1],[],e,s,gg)
_(r,oLU)
var xKU=_v()
_(r,xKU)
if(_oz(z,3,e,s,gg)){xKU.wxVkey=1
var fMU=_mz(z,'chgj',['bind:closeUnifiedPropagandaPopup',4,'isShowIpxBar',1,'showPopup',2,'unifiedPropagandaData',3],[],e,s,gg)
_(xKU,fMU)
}
xKU.wxXCkey=1
xKU.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/7386.wxml'] = [$gwx42_XC_37, './asyncCommonPackage/7386.wxml'];else __wxAppCode__['asyncCommonPackage/7386.wxml'] = $gwx42_XC_37( './asyncCommonPackage/7386.wxml' );
	;__wxRoute = "asyncCommonPackage/7386";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/7386.js";define("asyncCommonPackage/7386.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,t=require("./24f9.js");a().yx_req("./b8a1.js")(e),(0,t.defineComponent)({properties:{unifiedPropagandaData:{type:Object},isCustomTab:{type:Boolean},isShowIpxBar:{type:Boolean,value:!1},bottom:{type:Number,value:0}},data:{showPop:!1},methods:{getLxParams:function(){return{sku_id:this.data.unifiedPropagandaData.skuId}},onMvReport:function(e){try{var t,o=null==(t=a().page())?void 0:t.mvHandler;"function"==typeof o&&o(e.detail)}catch(a){}},togglePopFn:function(){var e=!this.data.showPop;e&&a().$lxLog.mc("b_youxuan_9dsee4uf_mc",{sku_id:this.data.unifiedPropagandaData.skuId}),this.setData({showPop:e})}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/7386.js'});require("asyncCommonPackage/7386.js");