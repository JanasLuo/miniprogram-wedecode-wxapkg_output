$gwx15_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_20 || [];
function gz$gwx15_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[6],[[7],[3,'tileData']],[3,'list']],[[4],[[5]]]])
Z([3,'*this'])
Z([[7],[3,'activityType']])
Z([3,'tileActivityContainerOnLXEvent'])
Z([3,'tileActivityContainerOnMessage'])
Z([a,[3,'team-item-'],[[7],[3,'index']]])
Z([[7],[3,'item']])
Z(z[5][2])
Z([[7],[3,'userGroup']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_20=true;
var x=['./sub-tile/common/components/team-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_20_1()
var hGH=_v()
_(r,hGH)
var oHH=function(oJH,cIH,lKH,gg){
var tMH=_mz(z,'team-coupon-card',['activityType',2,'bind:lx',1,'bind:message',2,'class',3,'coupon',4,'index',5,'userGroup',6],[],oJH,cIH,gg)
_(lKH,tMH)
return lKH
}
hGH.wxXCkey=4
_2z(z,0,oHH,e,s,gg,hGH,'item','index','*this')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/team-banner/index.wxml'] = [$gwx15_XC_20, './sub-tile/common/components/team-banner/index.wxml'];else __wxAppCode__['sub-tile/common/components/team-banner/index.wxml'] = $gwx15_XC_20( './sub-tile/common/components/team-banner/index.wxml' );
	;__wxRoute = "sub-tile/common/components/team-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/team-banner/index.js";define("sub-tile/common/components/team-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tileProps:{type:Object},tileData:{type:Object},userGroup:{type:Object},activityType:{type:String,value:""}},observers:{tileData:function(t){var e=this,i=(t||{}).list;i&&i.length&&(this.obMap||(this.obMap=new Map),i.forEach((function(t,i){var n=".team-item-".concat(i);if(!e.obMap.has(n)){var o=e.createIntersectionObserver();o.relativeToViewport().observe(n,(function(n){n.intersectionRatio>0&&(e.itemViewReport(t,i),o.disconnect())})),e.obMap.set(n,o)}})))}},methods:{itemViewReport:function(t,e){var i=t.activityUuid,n=t.channelURLKey,o=t.id;this.triggerEvent("lx",{type:"view",bid:"b_waimai_8p8cxg2p_mv",custom:{task_id:o||-999,progress_state:"Ongoing",list_goods_position:e+1,page_index:0,activity_id:i||"",coupon_id:n||""}})},tileActivityContainerOnLXEvent:function(t){var e=t.type,i=t.detail;this.triggerEvent(e,i)},tileActivityContainerOnMessage:function(t){var e=t.type,i=t.detail;this.triggerEvent(e,i)}}});
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/team-banner/index.js'});require("sub-tile/common/components/team-banner/index.js");