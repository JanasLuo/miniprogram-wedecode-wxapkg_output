$gwx16_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_27 || [];
function gz$gwx16_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'jumpUrl']])
Z([3,'handleJump'])
Z([3,'food-safety-entry'])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/travelcube/457433b05836f2f10c26bcca7b6b25ee379.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_27=true;
var x=['./mt/components/food/safety-file-entry/safety-file-entry.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_27_1()
var x3Q=_v()
_(r,x3Q)
if(_oz(z,0,e,s,gg)){x3Q.wxVkey=1
var o4Q=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var f5Q=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(o4Q,f5Q)
_(x3Q,o4Q)
}
x3Q.wxXCkey=1
x3Q.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/safety-file-entry/safety-file-entry.wxml'] = [$gwx16_XC_27, './mt/components/food/safety-file-entry/safety-file-entry.wxml'];else __wxAppCode__['mt/components/food/safety-file-entry/safety-file-entry.wxml'] = $gwx16_XC_27( './mt/components/food/safety-file-entry/safety-file-entry.wxml' );
	;__wxRoute = "mt/components/food/safety-file-entry/safety-file-entry";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/safety-file-entry/safety-file-entry.js";define("mt/components/food/safety-file-entry/safety-file-entry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),i=require("../../../../utils/util.js"),e=require("../../../../utils/lx.js"),o=getApp().accountSDK;Component({properties:{poiId:{type:String,default:null,observer:"onPoiIdChange"},poiIdEncrypt:{type:String,default:null}},data:{jumpUrl:""},methods:{onPoiIdChange:function(t){var o=this;if(t){var n={url:"".concat("https://apimeishi.meituan.com","/meishi/weixinapp/v1/poi/extra/").concat(t),data:{poiIdEncrypt:this.data.poiIdEncrypt},useSign:!0,useSignAndSiua:!0},a=this;i.request(n).then((function(i){var n=i.statusCode,p=i.data||{},r=(p.data||{}).foodSafe||{};200===n&&200===p.code&&r.jumpUrl&&(a.setData({jumpUrl:r.jumpUrl}),e.moduleView("b_group_x22rhiis_mv",{poi_id:t,poi_id_encrypt:o.data.poiIdEncrypt}))}))}},handleJump:function(){var i=this;o.getAuthInfo(!0).then((function(o){if(o){e.moduleClick("b_group_x22rhiis_mc",{poi_id:i.data.poiId,poi_id_encrypt:i.data.poiIdEncrypt});var n=i.data.jumpUrl,a=encodeURIComponent(n);t.navigateTo({url:"/index/pages/h5/h5?weburl=".concat(a,"&f_token=1")})}else t.showToast({title:"登录状态异常，请尝试重新登录或联系客服咨询解决",icon:"none"})}))}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/safety-file-entry/safety-file-entry.js'});require("mt/components/food/safety-file-entry/safety-file-entry.js");