$gwx61_XC_124=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_124 || [];
function gz$gwx61_XC_124_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_124_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_124_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_124_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'brandInfoIndex'])
Z([3,'brandInfo'])
Z([[7],[3,'brandInfoList']])
Z([3,'iconInfo'])
Z([3,'brand-info-img'])
Z([3,'aspectFit'])
Z([[2,'||'],[[6],[[7],[3,'brandInfo']],[3,'iconUrl']],[1,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/brand_info_icon_white.b0e8f8.png']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_124_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_124_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_124=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_124=true;
var x=['./maicai/pages/maicai/components/newBrand/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_124_1()
var oJ2B=_v()
_(r,oJ2B)
var lK2B=function(tM2B,aL2B,eN2B,gg){
var oP2B=_mz(z,'image',['class',4,'mode',1,'src',2],[],tM2B,aL2B,gg)
_(eN2B,oP2B)
return eN2B
}
oJ2B.wxXCkey=4
_2z(z,2,lK2B,e,s,gg,oJ2B,'brandInfo','brandInfoIndex','iconInfo')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_124";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_124();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/maicai/components/newBrand/index.wxml'] = [$gwx61_XC_124, './maicai/pages/maicai/components/newBrand/index.wxml'];else __wxAppCode__['maicai/pages/maicai/components/newBrand/index.wxml'] = $gwx61_XC_124( './maicai/pages/maicai/components/newBrand/index.wxml' );
	;__wxRoute = "maicai/pages/maicai/components/newBrand/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/pages/maicai/components/newBrand/index.js";define("maicai/pages/maicai/components/newBrand/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-app-adaptor").getApp,t=require("../../../../npm/@babel/runtime/helpers/interopRequireDefault.js").default,n=t(require("../../../../npm/@babel/runtime/regenerator/index.js")),r=t(require("../../../../npm/@babel/runtime/helpers/asyncToGenerator.js"));require("../../../../utils/component.js")(new function(){this.methods={adjustBrand:function(){var t=this;return(0,r.default)(n.default.mark((function r(){var a,i,s,d,o,u;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if((a=t.data.brandPromotion)&&a.brandInfoList&&0!==a.brandInfoList.length){n.next=3;break}return n.abrupt("return");case 3:return i=e().getModule("systemInfo").systemInfo.screenWidth,n.next=6,t.getBrandWidth("brand-0");case 6:return s=n.sent,n.next=9,t.getBrandWidth("brand-1");case 9:return d=n.sent,n.next=12,t.getBrandWidth("brand-2");case 12:(o=n.sent)>(u=i-80*i/750)?t.setData({singleBrandBeyondMaxWidth:!0,brandInfoList:a.brandInfoList.slice(2)||[]}):o+d>u?t.setData({singleBrandBeyondMaxWidth:!1,brandInfoList:a.brandInfoList.slice(2)||[]}):o+d+s>u&&t.setData({singleBrandBeyondMaxWidth:!1,brandInfoList:a.brandInfoList.slice(1)||[]});case 15:case"end":return n.stop()}}),r)})))()},getBrandWidth:function(e){var t=this;return new Promise((function(n){var r=t.createSelectorQuery();r.select("."+e).boundingClientRect(),r.exec((function(e){var t=(e&&e[0]||{}).width;n(void 0===t?0:t)}))}))}},this.properties={brandPromotion:{type:Object,observer:function(e){var t=this;this.setData({brandInfoList:e.brandInfoList||[]},(function(){t.adjustBrand()}))}},customStyle:{type:String,value:""}},this.data={brandPromotion:{brandInfoList:[]},singleBrandBeyondMaxWidth:!1}});
},{isPage:false,isComponent:true,currentFile:'maicai/pages/maicai/components/newBrand/index.js'});require("maicai/pages/maicai/components/newBrand/index.js");