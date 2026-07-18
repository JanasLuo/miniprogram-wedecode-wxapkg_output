$gwx85_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx85_XC_3 || [];
function gz$gwx85_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx85_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx85_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx85_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[3,'__rax-view '],[[7],[3,'_d0']]])
Z([a,[[7],[3,'__tagId']],[3,'-102']])
Z([3,'_e0'])
Z([3,'et'])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d4']])
})(__WXML_GLOBAL__.ops_cached.$gwx85_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx85_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx85_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx85_XC_3=true;
var x=['./ticketMaxLanding/components/AggregationShelf/components/Header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx85_XC_3_1()
var x5=_v()
_(r,x5)
if(_oz(z,0,e,s,gg)){x5.wxVkey=1
var o6=_n('view')
_rz(z,o6,'class',1,e,s,gg)
var c8=_mz(z,'_hfe_max-image',['__tagId',2,'bindonClick',1,'className',2,'source',3],[],e,s,gg)
_(o6,c8)
var f7=_v()
_(o6,f7)
if(_oz(z,6,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
_(x5,o6)
}
x5.wxXCkey=1
x5.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx85_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx85_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketMaxLanding/components/AggregationShelf/components/Header/index.wxml'] = [$gwx85_XC_3, './ticketMaxLanding/components/AggregationShelf/components/Header/index.wxml'];else __wxAppCode__['ticketMaxLanding/components/AggregationShelf/components/Header/index.wxml'] = $gwx85_XC_3( './ticketMaxLanding/components/AggregationShelf/components/Header/index.wxml' );
	;__wxRoute = "ticketMaxLanding/components/AggregationShelf/components/Header/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketMaxLanding/components/AggregationShelf/components/Header/index.js";define("ticketMaxLanding/components/AggregationShelf/components/Header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/_babel/runtime/helpers/interopRequireDefault.js"),t=require("../../../../npm/@hfe/jsx2mp-runtime"),n=e(require("../../../../npm/classnames/index.js")),a=function(e){return"".concat(2*e,"rpx")};a(12),a(18);Component((0,t.createComponent)((function(e){var a=e.isCareFont,i=e.onClickClose,d=e.dealTitle,r=e.options,s=e.selected,u=0===r.length&&0!==s.length?"已选：".concat(s.join(" + ")):"请先选择".concat(r.join("、"),"，选择完后即可查看购买须知");this._updateChildProps("102",{onClick:i,className:"et",source:{uri:"https://p0.meituan.net/ingee/d0b39377f6d4a84db271e57241da70e71488.png"}}),this._updateData({_d0:(0,n.default)("en",{eo:a}),_d1:(0,n.default)("eq",{er:a}),_d2:d,_d3:{uri:"https://p0.meituan.net/ingee/d0b39377f6d4a84db271e57241da70e71488.png"},_d4:!1,_d5:(0,n.default)("eu",{ev:a}),_d6:u,_s0:(0,t.createStyle)({height:5})}),this._updateMethods({_e0:i})}),{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'ticketMaxLanding/components/AggregationShelf/components/Header/index.js'});require("ticketMaxLanding/components/AggregationShelf/components/Header/index.js");