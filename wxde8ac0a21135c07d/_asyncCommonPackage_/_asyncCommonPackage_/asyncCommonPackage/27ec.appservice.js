$gwx42_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_18 || [];
function gz$gwx42_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'onPopupClose'])
Z([[7],[3,'maskStyle']])
Z(z[0])
Z([[7],[3,'title']])
Z([[6],[[7],[3,'skuItems']],[1,0]])
Z([[2,'!'],[[7],[3,'isTabPage']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_18=true;
var x=['./asyncCommonPackage/27ec.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_18_1()
var a0L=_v()
_(r,a0L)
if(_oz(z,0,e,s,gg)){a0L.wxVkey=1
var tAM=_mz(z,'gadc',['bind:close',1,'maskStyle',1,'show',2,'title',3],[],e,s,gg)
var bCM=_n('egae')
_rz(z,bCM,'skuItem',5,e,s,gg)
_(tAM,bCM)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,6,e,s,gg)){eBM.wxVkey=1
}
eBM.wxXCkey=1
_(a0L,tAM)
}
a0L.wxXCkey=1
a0L.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/27ec.wxml'] = [$gwx42_XC_18, './asyncCommonPackage/27ec.wxml'];else __wxAppCode__['asyncCommonPackage/27ec.wxml'] = $gwx42_XC_18( './asyncCommonPackage/27ec.wxml' );
	;__wxRoute = "asyncCommonPackage/27ec";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/27ec.js";define("asyncCommonPackage/27ec.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e,i=require("./_api.js").qw.getApp,n=require("./_api.js").qw.Component,o=i().yx_req("./1838.js")(i().yx_req("./5e9d.js")),s=require("./24f9.js"),a=i().yx_req("./92fd.js"),r=(i().yx_req("./b8a1.js")(n),i());(0,s.defineComponent)({properties:{show:{value:!1,type:Boolean},skuItems:{value:[],type:Array},title:{value:"",type:String},buttonView:{value:[],type:Array},bids:{value:{},type:Object},maskStyle:{value:"",type:String}},data:{title:"",closeBtn:"",confirmBtn:"",isIpx:(null==(t=r.$systemInfo)||null==(e=t.systemInfo)?void 0:e.isIpx)||!1,leftBtnCode:0,rightBtnCode:1},observers:{"title,buttonView":function(t,e){if(!(this.data.title&&this.data.closeBtn&&this.data.confirmBtn)&&t&&e.length){var i=(0,o.default)(e,2),n=i[0],s=void 0===n?{}:n,a=s.desc,r=void 0===a?"":a,l=s.code,d=void 0===l?0:l,u=i[1],c=void 0===u?{}:u,f=c.desc,h=void 0===f?"":f,v=c.code,m=void 0===v?0:v;this.setData({title:t,closeBtn:r,confirmBtn:h,leftBtnCode:d,rightBtnCode:m})}}},lifetimes:{attached:function(){var t=a.tabBarList.findIndex((function(t){var e,n;return t===(null==(e=i())||null==(n=e.page())?void 0:n.route)}))>-1;this.setData({isTabPage:t})},ready:function(){var t=this.data.bids.popup;r.$lxLog.mv(t+"_mv")}},methods:{onPopupClose:function(){this.triggerEvent("close")},handleLeftBtnClick:function(){var t=this.data.leftBtnCode;6!==t?31===t&&this.onConfirm():this.onClose()},handleRightBtnClick:function(){var t=this.data.rightBtnCode;6!==t?31===t&&this.onConfirm():this.onClose()},onClose:function(){var t=this.data.bids.closeBtn;r.$lxLog.mc(t+"_mc"),this.onPopupClose()},onConfirm:function(){var t=this.data.bids.confirmBtn;r.$lxLog.mc(t+"_mc"),this.triggerEvent("confirm",{skuItems:this.data.skuItems})}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/27ec.js'});require("asyncCommonPackage/27ec.js");