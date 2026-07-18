$gwx72_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_22 || [];
function gz$gwx72_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'m-t'])
Z([[2,'>'],[[6],[[7],[3,'mobile']],[3,'length']],[1,0]])
Z([3,'clearMobile'])
Z([3,'icon-common'])
Z([3,'https://p0.meituan.net/travelcube/11832d321e2460b861e4efc374d2c02d1800.png@30w_30h_80q'])
Z([[7],[3,'isMobileErr']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_22=true;
var x=['./bus-miniprogram/pages/buy/components/mobile/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_22_1()
var lYH=_n('view')
_rz(z,lYH,'class',0,e,s,gg)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,1,e,s,gg)){aZH.wxVkey=1
var e2H=_mz(z,'image',['bindtap',2,'class',1,'src',2],[],e,s,gg)
_(aZH,e2H)
}
var t1H=_v()
_(lYH,t1H)
if(_oz(z,5,e,s,gg)){t1H.wxVkey=1
}
aZH.wxXCkey=1
aZH.wxXCkey=3
t1H.wxXCkey=1
_(r,lYH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/mobile/index.wxml'] = [$gwx72_XC_22, './bus-miniprogram/pages/buy/components/mobile/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/mobile/index.wxml'] = $gwx72_XC_22( './bus-miniprogram/pages/buy/components/mobile/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/mobile/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/mobile/index.js";define("bus-miniprogram/pages/buy/components/mobile/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,i=e(require("../../../../common/lx")),t=e(require("../../../../utils/util")),r=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{mobile:{type:String,value:"",observer:function(e){this.validateMobile(e)}}},data:{isMobileErr:!1,isMobileFocus:!1},methods:{inputMobile:function(e){this.triggerEvent("inputMobile",e.detail.value),this.setData({isMobileFocus:!0})},validateMobile:function(e){var i=!t.default.validatePhone(e);!i&&this.data.isMobileFocus&&r.hideKeyboard(),this.setData({isMobileErr:i}),this.triggerEvent("blurMobile",i)},clearMobile:function(){i.default.trafficModuleClick("b_traffic_ccp41fbb_mc"),this.triggerEvent("clearMobile")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/mobile/index.js'});require("bus-miniprogram/pages/buy/components/mobile/index.js");