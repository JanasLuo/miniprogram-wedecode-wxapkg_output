$gwx72_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_47 || [];
function gz$gwx72_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[7],[3,'_neighborRouteList']])
Z([3,'index'])
Z([3,'selectRoute'])
Z([3,'neighbor-route-bus'])
Z([[7],[3,'item']])
Z([3,'city-arrow'])
Z([3,'https://p0.meituan.net/travelcube/a12d44f69b90c8af6339a30ccaaf4caa615.png'])
Z([[6],[[7],[3,'item']],[3,'ticketPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_47=true;
var x=['./bus-miniprogram/pages/list/components/list-neighbor-route/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_47_1()
var oLS=_v()
_(r,oLS)
var xMS=function(fOS,oNS,cPS,gg){
var oRS=_mz(z,'view',['catchtap',3,'class',1,'data-value',2],[],fOS,oNS,gg)
var oTS=_mz(z,'image',['class',6,'src',1],[],fOS,oNS,gg)
_(oRS,oTS)
var cSS=_v()
_(oRS,cSS)
if(_oz(z,8,fOS,oNS,gg)){cSS.wxVkey=1
}
cSS.wxXCkey=1
_(cPS,oRS)
return cPS
}
oLS.wxXCkey=4
_2z(z,1,xMS,e,s,gg,oLS,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/list-neighbor-route/index.wxml'] = [$gwx72_XC_47, './bus-miniprogram/pages/list/components/list-neighbor-route/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/list-neighbor-route/index.wxml'] = $gwx72_XC_47( './bus-miniprogram/pages/list/components/list-neighbor-route/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/list-neighbor-route/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/list-neighbor-route/index.js";define("bus-miniprogram/pages/list/components/list-neighbor-route/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../../npm/date-fns/format/index.js")),r=e(require("../../../../common/lx"));Component({properties:{neighborRouteList:{type:Array,value:[]}},data:{_neighborRouteList:[]},observers:{neighborRouteList:function(e){if(e&&e.length){var r=e.map((function(e){return Object.assign(e,{formDateStr:(0,t.default)(e.departureDateStr,"MM月DD日")})}));this.setData({_neighborRouteList:r})}}},lifetimes:{attached:function(){var e=this.data._neighborRouteList[0]||{};r.default.trafficModuleView("b_traffic_8seelfvh_mv",{arrive_city_code:e.arriveCityCode,bus_date:e.departureDateStr,depart_city_code:e.departCityCode})}},methods:{selectRoute:function(e){var t=(e&&e.currentTarget&&e.currentTarget.dataset).value,a=void 0===t?{}:t;r.default.trafficModuleClick("b_traffic_8seelfvh_mc",{arrive_city_code:a.arriveCityCode,bus_date:a.departureDateStr,depart_city_code:a.departCityCode}),this.triggerEvent("changeRoute",{departureCityName:a.departCityName,departureCityCode:a.departCityCode,departureStationName:a.departStationName,arrivalCityName:a.arriveCityName,arrivalCityCode:a.arriveCityCode,arrivalStationName:a.arriveStationName,startDate:a.departureDateStr})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/list-neighbor-route/index.js'});require("bus-miniprogram/pages/list/components/list-neighbor-route/index.js");