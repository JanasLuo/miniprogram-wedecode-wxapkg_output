$gwx102_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_76 || [];
function gz$gwx102_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMapRegionChange'])
Z([3,'homeMap'])
Z(z[1])
Z([[6],[[7],[3,'mapPoint']],[3,'lat']])
Z([[6],[[7],[3,'mapPoint']],[3,'lng']])
Z([[7],[3,'markers']])
Z([[7],[3,'scale']])
Z([[7],[3,'bubbleError']])
Z([[7],[3,'bubbleErrorText']])
Z([[7],[3,'pinTextArr']])
Z([[7],[3,'receiveAddress']])
Z([[7],[3,'mapClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_76=true;
var x=['./paotui/pages/index/components/mapNew/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_76_1()
var l3Y=_mz(z,'map',['bind:regionchange',0,'class',1,'id',1,'latitude',2,'longitude',3,'markers',4,'scale',5],[],e,s,gg)
var t5Y=_mz(z,'pin-text',['bubbleError',7,'bubbleErrorText',1,'pinTextArr',2,'receiveAddress',3],[],e,s,gg)
_(l3Y,t5Y)
var a4Y=_v()
_(l3Y,a4Y)
if(_oz(z,11,e,s,gg)){a4Y.wxVkey=1
}
a4Y.wxXCkey=1
_(r,l3Y)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/pages/index/components/mapNew/index.wxml'] = [$gwx102_XC_76, './paotui/pages/index/components/mapNew/index.wxml'];else __wxAppCode__['paotui/pages/index/components/mapNew/index.wxml'] = $gwx102_XC_76( './paotui/pages/index/components/mapNew/index.wxml' );
	;__wxRoute = "paotui/pages/index/components/mapNew/index";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/pages/index/components/mapNew/index.js";define("paotui/pages/index/components/mapNew/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a,s=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../npm/tslib/tslib.es6.js"),r=require("../../../../modules/utils/log.js"),n=require("../../../../modules/utils/storage.js"),d=require("../../store/index.js"),u=require("../../store/data/index.js"),o=require("../../store/state/index.js"),l=require("../../store/util.js"),p=s(require("../../../../modules/customComponent.js")),c=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("paotui",{privacyMode:!0});(a=e||(e={})).gesture="gesture",a.update="update",function(e){e.drag="drag",e.scale="scale",e.update="update"}(t||(t={})),(0,p.default)({attached:function(){(0,d.useStore)(this,["pageMode","mapPoint","actPoint","scale","markers","pinTextVisible","pinTextArr","receiveAddress","bubbleError","bubbleErrorText","mapClass"])},methods:{onMapRegionChange:function(a){var s,n=(0,d.getState)(),u=n.pinTextVisible,p=n.pageMode;if("begin"===a.type&&(!a.causedBy||a.causedBy===e.gesture)&&u)return(0,d.immediateDispatch)({mapClass:"centerPoint normalStatus",pinTextVisible:!1});if("end"===a.type&&(!a.causedBy||a.causedBy===t.drag)){(0,r.log)("拖动地图"),(0,d.immediateDispatch)({selectedType:0});var g=this.data.pageMode===o.IPageMode.deliveryFetch?"receiveAddress":"sendAddress";(0,l.isDelivery)(p)&&(0,d.immediateDispatch)(((s={})[g]=(0,i.__assign)((0,i.__assign)({},(0,d.getState)(g)),{address:"正在获取定位...",phone:null,houseNumber:null,addressTag:null,placeholder:"请填写联系人",name:null}),s)),(0,d.dispatch)({userChangelocate:!0}),(0,d.dispatch)((function(e){return e.getCenterLocationAndUpdate}),c.createMapContext("homeMap",this))}}},observers:{"actPoint.**,pageMode":function(e,t){var a=(0,n.getItem)("actPoint")||{},s=u.TIAN_AN_MEN_LOCATION;(0,l.isDelivery)(t)&&(null==e?void 0:e.lng)&&(null==e?void 0:e.lat)?s=e:a.lng&&a.lat&&(s=a),(0,d.dispatch)({mapPoint:s})}}});
},{isPage:false,isComponent:true,currentFile:'paotui/pages/index/components/mapNew/index.js'});require("paotui/pages/index/components/mapNew/index.js");