$gwx34_XC_105=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_105 || [];
function gz$gwx34_XC_105_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_105_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_105_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_105_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card wifi-list-wrapper'])
Z([[2,'<='],[[6],[[7],[3,'wifiList']],[3,'length']],[1,0]])
Z([3,'wifi'])
Z([[7],[3,'wifiList']])
Z([[6],[[7],[3,'wifi']],[3,'roomNo']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_105_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_105_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_105=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_105=true;
var x=['./hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi-component/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_105_1()
var xABB=_n('view')
_rz(z,xABB,'class',0,e,s,gg)
var oBBB=_v()
_(xABB,oBBB)
if(_oz(z,1,e,s,gg)){oBBB.wxVkey=1
}
var fCBB=_v()
_(xABB,fCBB)
var cDBB=function(oFBB,hEBB,cGBB,gg){
var lIBB=_v()
_(cGBB,lIBB)
if(_oz(z,4,oFBB,hEBB,gg)){lIBB.wxVkey=1
}
lIBB.wxXCkey=1
return cGBB
}
fCBB.wxXCkey=2
_2z(z,3,cDBB,e,s,gg,fCBB,'wifi','index','')
oBBB.wxXCkey=1
_(r,xABB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_105";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_105();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi-component/index.wxml'] = [$gwx34_XC_105, './hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi-component/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi-component/index.wxml'] = $gwx34_XC_105( './hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi-component/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi-component/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi-component/index.js";define("hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi-component/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),t=require("../../components/configs/casterEvent").casterEvent;Component({properties:{wifiList:{type:Array},refreshText:{type:String},isHeaderTop:{type:Boolean}},methods:{refresh:function(){t.emit("refresh")},goToSearch:function(){t.emit("toggle-search-container")},clickService:function(i){e.setClipboardData({_mt:{sceneToken:"dd-577a797a5b68d83f"},data:i.currentTarget.dataset.wifiInfo.wifiPwd,success:function(){e.showToast({title:"密码已复制",icon:"none"})}}),t.emit("toggle-copy-dialog",i.currentTarget.dataset.wifiInfo)}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi-component/index.js'});require("hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi-component/index.js");