$gwx78_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_16 || [];
function gz$gwx78_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'launch-wrap'])
Z([3,'app-launch'])
Z([[7],[3,'canLaunchApp']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_16=true;
var x=['./ticket/components/native-com/app-launch/launch-mask/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_16_1()
var cEE=_n('view')
_rz(z,cEE,'class',0,e,s,gg)
var lGE=_n('slot')
_rz(z,lGE,'name',1,e,s,gg)
_(cEE,lGE)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,2,e,s,gg)){oFE.wxVkey=1
}
oFE.wxXCkey=1
_(r,cEE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/app-launch/launch-mask/index.wxml'] = [$gwx78_XC_16, './ticket/components/native-com/app-launch/launch-mask/index.wxml'];else __wxAppCode__['ticket/components/native-com/app-launch/launch-mask/index.wxml'] = $gwx78_XC_16( './ticket/components/native-com/app-launch/launch-mask/index.wxml' );
	;__wxRoute = "ticket/components/native-com/app-launch/launch-mask/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/native-com/app-launch/launch-mask/index.js";define("ticket/components/native-com/app-launch/launch-mask/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=a(require("../../../../common/WXAPI")),e=a(require("../../../../controller/index")),i=a(require("../../../../common/global")),o=a(require("./mge"));function a(t){return t&&t.__esModule?t:{default:t}}var n=e.default.getInstance(),p=i.default.getInstance(),r=global.TripLibs.qs;Component({options:{multipleSlots:!0},properties:{canLaunchApp:{type:Boolean},poiId:{type:String},shopuuid:{type:String}},ready:function(){var t={id:this.data.poiId,shopuuid:this.data.shopuuid,channel:"travel"};p.get("shareToAppLch")&&(t.lch=p.get("shareToAppLch"));var e=n.get("source")||"";this.setData({showApp:!0,appUrl:("weChat_dp"===e?"dianping://shopinfo":"imeituan://www.meituan.com/poi")+"?"+r.stringify(t),source:e})},methods:{launchAppError:function(){t.default.showToast({title:"请查看是否安装"+("weChat_dp"===this.data.source?"点评":"美团")+"App",icon:"none"})},emitTap:function(){o.default.clickBtn({poi_id:this.data.poiId,shopuuid:this.data.shopuuid}),this.triggerEvent("launchtap")}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/native-com/app-launch/launch-mask/index.js'});require("ticket/components/native-com/app-launch/launch-mask/index.js");