$gwx47_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_4 || [];
function gz$gwx47_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onChange'])
Z([3,'radio-image'])
Z([[2,'?:'],[[7],[3,'disabled']],[[7],[3,'unCheckedDisabledIcon']],[[2,'?:'],[[7],[3,'checked']],[[7],[3,'checkedIcon']],[[7],[3,'unCheckedIcon']]]])
Z([a,[3,'width: '],[[7],[3,'size']],[3,'rpx; height: '],[[7],[3,'size']],[3,'rpx;']])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_4=true;
var x=['./waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/common/radio/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_4_1()
var oRH=_mz(z,'image',['bind:tap',0,'class',1,'src',1,'style',2],[],e,s,gg)
_(r,oRH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/common/radio/index.wxml'] = [$gwx47_XC_4, './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/common/radio/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/common/radio/index.wxml'] = $gwx47_XC_4( './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/common/radio/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/common/radio/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/common/radio/index.js";define("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/common/radio/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{disabled:{type:Boolean,default:!1},newStyle:{type:Boolean,default:!1,observer:function(e){e&&this.setData({checkedIcon:"https://p0.meituan.net/travelcube/0eb0492986eaff2064a61d241f5cec1e4193.png",unCheckedIcon:"https://p0.meituan.net/travelcube/1e2c75571b47437877981d76e173d97f1649.png"})}},newDisableStyle:{type:Boolean,default:!1},checked:{type:Boolean,default:!1},newVersionPage:{type:Boolean,value:!1,observer:function(e){e&&this.setData({checkedIcon:"https://p0.meituan.net/phfimage/74e6f28f6e909a587736cddf844ba981892.png",unCheckedIcon:"https://p0.meituan.net/travelcube/1e2c75571b47437877981d76e173d97f1649.png"})}},size:{type:Number,value:36}},data:{checkedIcon:"https://p0.meituan.net/travelcube/2d7d7c7ab1edc9516e8e1fe170d959483451.png",unCheckedIcon:"https://p1.meituan.net/travelcube/0764190f200e8ebd0ee553277c300d031556.png",unCheckedDisabledIcon:"https://p0.meituan.net/ingee/9684146d04a1f0d47002e87466467b171540.png"},methods:{onChange:function(){this.triggerEvent("onChange",!this.data.checked)}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/common/radio/index.js'});require("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/billCommon/common/radio/index.js");