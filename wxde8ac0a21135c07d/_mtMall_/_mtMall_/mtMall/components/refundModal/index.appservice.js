$gwx96_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_67 || [];
function gz$gwx96_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([3,'xxx'])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_67=true;
var x=['./mtMall/components/refundModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_67_1()
var c34=_mz(z,'thh-dialog',['display',0,'type',1],[],e,s,gg)
_(r,c34)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/refundModal/index.wxml'] = [$gwx96_XC_67, './mtMall/components/refundModal/index.wxml'];else __wxAppCode__['mtMall/components/refundModal/index.wxml'] = $gwx96_XC_67( './mtMall/components/refundModal/index.wxml' );
	;__wxRoute = "mtMall/components/refundModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/refundModal/index.js";define("mtMall/components/refundModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../utils/util.js"),o="close",r="refund",s="orderDetail",i="refoundDetail",_="selectProducts",l=t(t(t(t({},"orderList",{cid:"c_shangou_ol_sp_group_nd18xylr",mbid:"b_shangou_ol_sp_group_lpksxvtm_mv",cbid:"b_shangou_ol_sp_group_lpksxvtm_mc"}),s,{cid:"c_group_5s17bgky",mbid:"b_shangou_ol_sp_group_xefvhd3j_mv",cbid:"b_shangou_ol_sp_group_xefvhd3j_mc"}),i,{cid:"c_shangou_ol_sp_group_rgdii9wq",mbid:"b_shangou_ol_sp_group_rvvir4vj_mv",cbid:"b_shangou_ol_sp_group_rvvir4vj_mc"}),_,{cid:"c_shangou_ol_sp_group_h3f0dn3r",mbid:"b_shangou_ol_sp_group_vm8s2wj9_mv",cbid:"b_shangou_ol_sp_group_vm8s2wj9_mc"});Component({properties:{display:{type:Boolean,value:!1},from:{type:String,value:""},totalReduce:{type:String,value:"0"},content:{type:String,value:""},leftBtn:{type:Object,value:{}},rightBtn:{type:Object,value:{}},orderStatus:{type:Number,value:0}},data:{title:""},observers:{content:function(){this.setData({title:this.data.content.replace("%s%",'<span style="color:red">'.concat(this.data.totalReduce,"</span>"))})},display:function(){this.data.display&&this.lxModulView()}},methods:{handleBtnClick:function(t){switch(t.currentTarget.dataset.action){case o:this.lxModulClick(1),this.triggerEvent("close");break;case r:this.lxModulClick(2),this.triggerEvent("refund")}},lxModulView:function(){var t=this.data,o=t.from,r=t.orderStatus,s=l[o].cid,i=l[o].mbid;e.lxCore.lx.moduleView(i,{order_status:r},{cid:s})},lxModulClick:function(t){var o=this.data,r=o.from,s=o.orderStatus,i=l[r].cid,_=l[r].cbid;e.lxCore.lx.moduleClick(_,{order_status:s,button_name:t},{cid:i})}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/refundModal/index.js'});require("mtMall/components/refundModal/index.js");