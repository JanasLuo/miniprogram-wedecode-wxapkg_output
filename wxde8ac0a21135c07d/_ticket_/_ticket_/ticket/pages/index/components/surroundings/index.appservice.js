$gwx78_XC_103=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_103 || [];
function gz$gwx78_XC_103_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_103_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_103_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_103_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'surroundings']],[3,'length']])
Z([3,'destination'])
Z([[7],[3,'surroundings']])
Z([[7],[3,'destination']])
Z([3,'gotoDestination'])
Z([3,'contents--item'])
Z([[6],[[7],[3,'destination']],[3,'id']])
Z([3,'contents--item--img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'destination']],[3,'poiImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_103_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_103_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_103=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_103=true;
var x=['./ticket/pages/index/components/surroundings/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_103_1()
var lACB=_v()
_(r,lACB)
if(_oz(z,0,e,s,gg)){lACB.wxVkey=1
var aBCB=_v()
_(lACB,aBCB)
var tCCB=function(bECB,eDCB,oFCB,gg){
var oHCB=_mz(z,'view',['bindtap',4,'class',1,'data-locationId',2],[],bECB,eDCB,gg)
var fICB=_mz(z,'image',['class',7,'mode',1,'src',2],[],bECB,eDCB,gg)
_(oHCB,fICB)
_(oFCB,oHCB)
return oFCB
}
aBCB.wxXCkey=4
_2z(z,2,tCCB,e,s,gg,aBCB,'destination','index','{{destination}}')
}
lACB.wxXCkey=1
lACB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_103";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_103();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/index/components/surroundings/index.wxml'] = [$gwx78_XC_103, './ticket/pages/index/components/surroundings/index.wxml'];else __wxAppCode__['ticket/pages/index/components/surroundings/index.wxml'] = $gwx78_XC_103( './ticket/pages/index/components/surroundings/index.wxml' );
	;__wxRoute = "ticket/pages/index/components/surroundings/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/index/components/surroundings/index.js";define("ticket/pages/index/components/surroundings/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=r(require("../../../../common/fetch/request.js")),i=r(require("../../../../controller/index")),e=r(require("../../../../common/WXAPI"));function r(t){return t&&t.__esModule?t:{default:t}}var a=i.default.getInstance();Component({properties:{},data:{title:"",surroundings:[]},ready:function(){var i=this,e=a.get("$city"),r=a.get("source");t.default.loading(!0).stream(!0).get("getDistricts",{source:r,cityId:e.id}).then((function(t){if(0===t.code&&t.data&&t.data.imageDistrict&&t.data.imageDistrict.length){var e=t.data.title;t.data.imageDistrict.forEach((function(t){t.poiLists=t.poiStrList.join("·"),i.data.surroundings.push(t)})),i.setData({title:e,surroundings:i.data.surroundings}),i.triggerEvent("getSurroundings")}}),(function(){}))},methods:{gotoDestination:function(t){var i=t.currentTarget.dataset.locationid;e.default.navigateTo({url:"/pages/poilist/poilist?origin=isFromDistrict&locationId="+i})}}});
},{isPage:false,isComponent:true,currentFile:'ticket/pages/index/components/surroundings/index.js'});require("ticket/pages/index/components/surroundings/index.js");