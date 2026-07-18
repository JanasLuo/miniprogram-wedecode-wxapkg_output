$gwx62_XC_103=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_103 || [];
function gz$gwx62_XC_103_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_103_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_103_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_103_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'item '],[[2,'?:'],[[2,'!'],[[7],[3,'inServiceArea']]],[1,'disabled'],[1,'']]])
Z([3,'onReloadLocation'])
Z([3,'reload'])
Z([a,[3,'reload-pic'],[[2,'?:'],[[7],[3,'loading']],[1,' loading'],[1,'']]])
Z([3,'scaleToFill'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/subPackages/location/images/reload_address.5a1412.png'])
Z([[7],[3,'addressSubTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_103_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_103_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_103=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_103=true;
var x=['./maicai-sub-1/subPackages/subPackages/location/components/currentAddress/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_103_1()
var oDUB=_n('view')
_rz(z,oDUB,'class',0,e,s,gg)
var cFUB=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var hGUB=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(cFUB,hGUB)
_(oDUB,cFUB)
var fEUB=_v()
_(oDUB,fEUB)
if(_oz(z,6,e,s,gg)){fEUB.wxVkey=1
}
fEUB.wxXCkey=1
_(r,oDUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_103";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_103();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai-sub-1/subPackages/subPackages/location/components/currentAddress/index.wxml'] = [$gwx62_XC_103, './maicai-sub-1/subPackages/subPackages/location/components/currentAddress/index.wxml'];else __wxAppCode__['maicai-sub-1/subPackages/subPackages/location/components/currentAddress/index.wxml'] = $gwx62_XC_103( './maicai-sub-1/subPackages/subPackages/location/components/currentAddress/index.wxml' );
	;__wxRoute = "maicai-sub-1/subPackages/subPackages/location/components/currentAddress/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai-sub-1/subPackages/subPackages/location/components/currentAddress/index.js";define("maicai-sub-1/subPackages/subPackages/location/components/currentAddress/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../maicai/mt-app-adaptor").getApp,a=require("../../../../../../maicai/npm/@babel/runtime/helpers/interopRequireDefault").default,t=a(require("../../../../../../maicai/npm/@babel/runtime/regenerator/index")),i=a(require("../../../../../../maicai/npm/@babel/runtime/helpers/extends")),r=a(require("../../../../../../maicai/npm/@babel/runtime/helpers/asyncToGenerator")),n=a(require("../../../../../../maicai/components/address/index")),s=a(require("../../../../../../maicai/config")),o=require("../../../../../../maicai/utils/component"),c=e();o(new function(){var e;this.attached=function(){this.location=null},this.methods={onReloadLocation:(e=(0,r.default)(t.default.mark((function e(a){var r,o,d;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(c.$lxLog.mc("b_v7pthdk4"),!this.data.loading){e.next=3;break}return e.abrupt("return");case 3:return c&&c.page&&c.page()&&c.page().loading(!0),e.prev=4,e.next=7,n.default.getWxLocation({refresh:!!a,useUserLocation:!0,sceneToken:s.default.privacyTokenMap.location.addressList});case 7:if(r=e.sent,this.location=r,!r){e.next=22;break}return this.setData({loading:!0}),e.prev=11,e.next=14,c.$service.getPosition(r);case 14:(null==(d=e.sent)?void 0:d.inServiceArea)&&"inviteReceive"===(null===(o=c.page())||void 0===o?void 0:o.from)&&c.$poi.togglePoiByLocation((0,i.default)({},r,{address:d.address})),this.setData({inServiceArea:"boolean"==typeof d.inServiceArea&&d.inServiceArea,addressTitle:d.address,addressSubTitle:d.inServiceArea?"":"当前定位不在服务范围"}),e.next=22;break;case 19:e.prev=19,e.t0=e.catch(11),c.page(-1).toast(e.t0.message||"服务繁忙!");case 22:e.next=27;break;case 24:e.prev=24,e.t1=e.catch(4),console.error(e.t1);case 27:return e.prev=27,this.setData({loading:!1}),c.page(-1).loading(!1),e.finish(27);case 31:case"end":return e.stop()}}),e,this,[[4,24,27,31],[11,19]])}))),function(){return e.apply(this,arguments)}),changeAddress:function(){c.$lxLog.mc("b_69vckj5q"),this.data.inServiceArea?c.$poi.togglePoiByLocation((0,i.default)({},this.location,{address:this.data.addressTitle})).then((function(){c.$router.goto(-1)})):c.page().toast({message:"该地址暂未开通业务哦"})}},this.properties={reload:{type:String,value:"",observer:function(e){e&&this.onReloadLocation()}}},this.data={loading:!1,inServiceArea:!1,addressTitle:"未获取到当前定位",addressSubTitle:"您可以重新获取定位服务"}});
},{isPage:false,isComponent:true,currentFile:'maicai-sub-1/subPackages/subPackages/location/components/currentAddress/index.js'});require("maicai-sub-1/subPackages/subPackages/location/components/currentAddress/index.js");