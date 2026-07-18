$gwx47_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_23 || [];
function gz$gwx47_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([[7],[3,'network']])
Z([3,'height: calc(100%);'])
Z([[2,'!'],[[7],[3,'network']]])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_23=true;
var x=['./waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/couponRelate/rich-text-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_23_1()
var fOS=_n('view')
_rz(z,fOS,'class',0,e,s,gg)
var cPS=_v()
_(fOS,cPS)
if(_oz(z,1,e,s,gg)){cPS.wxVkey=1
var oRS=_mz(z,'scroll-view',['scrollY',-1,'style',2],[],e,s,gg)
_(cPS,oRS)
}
var hQS=_v()
_(fOS,hQS)
if(_oz(z,3,e,s,gg)){hQS.wxVkey=1
}
cPS.wxXCkey=1
cPS.wxXCkey=3
hQS.wxXCkey=1
_(r,fOS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/couponRelate/rich-text-view/index.wxml'] = [$gwx47_XC_23, './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/couponRelate/rich-text-view/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/couponRelate/rich-text-view/index.wxml'] = $gwx47_XC_23( './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/couponRelate/rich-text-view/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/couponRelate/rich-text-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/couponRelate/rich-text-view/index.js";define("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/couponRelate/rich-text-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("phf",{privacyMode:!0});Component({properties:{nodes:Array,url:String,ruleModalShow:Boolean},data:{network:!0,formatUrl:""},lifetimes:{ready:function(){this.ruleShow()}},methods:{fetchData:function(a){var e=this;t.request({url:a,data:{},header:{"content-type":"application/json"},success:function(t){e.setData({network:!0,nodes:t.data})},fail:function(){e.setData({network:!1})}})},ruleShow:function(){if(this.data.ruleModalShow){var t=/^rt:\/\//;if(t.test(this.data.url)){var a="".concat(this.data.url.replace(t,"https://portal-portm.meituan.com/waimai/pweb/wmmp/cms/rich-text/json/"),".json");this.fetchData(a)}}}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/couponRelate/rich-text-view/index.js'});require("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/components/couponRelate/rich-text-view/index.js");