$gwx96_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_72 || [];
function gz$gwx96_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleAction'])
Z([3,'comment-wrap'])
Z([[2,'&&'],[[6],[[7],[3,'merchantComment']],[3,'titleUsers']],[[2,'>'],[[6],[[6],[[7],[3,'merchantComment']],[3,'titleUsers']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'merchantComment']],[3,'titleUsers']])
Z([3,'50%'])
Z([3,'img-avatar'])
Z([[9],[[9],[[8],'w',[1,32]],[[8],'h',[1,32]]],[[8],'c',[1,1]]])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_72=true;
var x=['./mtMall/components/shopScore/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_72_1()
var aB6=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var tC6=_v()
_(aB6,tC6)
if(_oz(z,2,e,s,gg)){tC6.wxVkey=1
var eD6=_v()
_(tC6,eD6)
var bE6=function(xG6,oF6,oH6,gg){
var cJ6=_mz(z,'thh-image',['borderRadius',4,'class',1,'clipping',2,'src',3],[],xG6,oF6,gg)
_(oH6,cJ6)
return oH6
}
eD6.wxXCkey=4
_2z(z,3,bE6,e,s,gg,eD6,'item','index','')
}
tC6.wxXCkey=1
tC6.wxXCkey=3
_(r,aB6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/shopScore/index.wxml'] = [$gwx96_XC_72, './mtMall/components/shopScore/index.wxml'];else __wxAppCode__['mtMall/components/shopScore/index.wxml'] = $gwx96_XC_72( './mtMall/components/shopScore/index.wxml' );
	;__wxRoute = "mtMall/components/shopScore/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/shopScore/index.js";define("mtMall/components/shopScore/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../utils/util.js"),s=require("../../utils/navigate.js");Component({addGlobalClass:!0,properties:{merchantComment:{type:Object,value:{},observer:"init"},poiId:{type:Number},cid:{type:String,value:""},spuId:{type:String},stid:{type:String,value:""},gSource:{type:String,value:""},page:{type:String,value:""}},methods:{init:function(){this.setModuleView()},setModuleView:function(){var e,i={stid:this.properties.stid||(null===(e=this.data.merchantComment)||void 0===e?void 0:e.stid),poi_id:this.properties.poiId,spu_id:this.properties.spuId||""};t.lxCore.lx.moduleView("b_shangou_ol_sp_group_8xmx0enq_mv",i,{cid:this.properties.cid})},handleAction:function(){var r,o="b_shangou_ol_sp_group_8xmx0enq_mc",p={stid:this.properties.stid||(null===(r=this.data.merchantComment)||void 0===r?void 0:r.stid),poi_id:this.properties.poiId,spu_id:this.properties.spuId||"",g_source:this.properties.gSource||""},d=getCurrentPages(),a=d[d.length-1];t.lxCore.lx.setTagWithCtx(a,"shangou_ol_sp_group",e({},this.properties.cid,i({bid:o},p))),t.lxCore.lx.moduleClick(o,p,{cid:this.properties.cid}),"detail"===this.data.page&&(0,s.toPage)("navigateTo","/mtMall/sub_pages/shopHome/index?poiId=".concat(this.data.poiId))}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/shopScore/index.js'});require("mtMall/components/shopScore/index.js");