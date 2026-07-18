$gwx9_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_1 || [];
function gz$gwx9_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'shareFloatShow']],[[7],[3,'floatClassName']]])
Z([3,'floatClick'])
Z([a,[3,'guide-float '],[[7],[3,'floatClassName']]])
Z([[2,'==='],[[7],[3,'floatClassName']],[1,'black']])
Z([[2,'==='],[[7],[3,'floatClassName']],[1,'white']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_1=true;
var x=['./car-package/components/app-guide-car/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_1_1()
var eN=_v()
_(r,eN)
if(_oz(z,0,e,s,gg)){eN.wxVkey=1
var bO=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,3,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,4,e,s,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(eN,bO)
}
eN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/components/app-guide-car/index.wxml'] = [$gwx9_XC_1, './car-package/components/app-guide-car/index.wxml'];else __wxAppCode__['car-package/components/app-guide-car/index.wxml'] = $gwx9_XC_1( './car-package/components/app-guide-car/index.wxml' );
	;__wxRoute = "car-package/components/app-guide-car/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/components/app-guide-car/index.js";define("car-package/components/app-guide-car/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e,t=(e=require("../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({options:{pureDataPattern:/^_/},properties:{pageName:{type:String,value:""}},data:{_seriesId:0,_specId:0,floatClassName:"",shareFloatShow:!1},lifetimes:{attached:function(){var e=this.data.pageName,t="";e&&"list"===e&&(t="black"),e&&"detail"===e&&(t="white"),this.setData({floatClassName:t})},ready:function(){this.getCompData()}},methods:{getCompData:function(){if(wx.canIUse("getEnterOptionsSync")){var e=wx.getEnterOptionsSync();if(![1007,1008,1036].includes(parseInt(e.scene)))return;var t=getCurrentPages(),a=t[t.length-1].options,s=!1,i=!1;try{s=a.sendfrom&&"wechat"===a.sendfrom,i=a.auto_open_from&&"autohome"===a.auto_open_from.split("_")[0]&&"qrcode"!==a.auto_open_from.split("_")[1]}catch(e){}a.seriesid&&(this.data._seriesId=a.seriesid),this.setData({shareFloatShow:a.seriesid&&(s||i)})}},floatClick:(0,t.default)((function(){var e=this.data,t=e._seriesId,a=e.pageName;a&&"list"===a&&getApp().AH_STAT.Event.stat("evt","click","auto_mini_series_picture_list_seriesdetail_click"),a&&"detail"===a&&getApp().AH_STAT.Event.stat("evt","click","auto_mini_series_picture_detail_seriesdetail_click"),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t)})}),300)}});
},{isPage:false,isComponent:true,currentFile:'car-package/components/app-guide-car/index.js'});require("car-package/components/app-guide-car/index.js");