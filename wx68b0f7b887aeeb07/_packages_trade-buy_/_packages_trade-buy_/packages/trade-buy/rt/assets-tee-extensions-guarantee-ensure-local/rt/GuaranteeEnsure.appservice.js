$gwx22_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_55 || [];
function gz$gwx22_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'yzGuarantee']])
Z([[2,'!'],[[7],[3,'hideYzGuarantee']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_55=true;
var x=['./packages/trade-buy/rt/assets-tee-extensions-guarantee-ensure-local/rt/GuaranteeEnsure.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_55_1()
var f7O=_v()
_(r,f7O)
if(_oz(z,0,e,s,gg)){f7O.wxVkey=1
var c8O=_v()
_(f7O,c8O)
if(_oz(z,1,e,s,gg)){c8O.wxVkey=1
}
c8O.wxXCkey=1
}
f7O.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/trade-buy/rt/assets-tee-extensions-guarantee-ensure-local/rt/GuaranteeEnsure.wxml'] = [$gwx22_XC_55, './packages/trade-buy/rt/assets-tee-extensions-guarantee-ensure-local/rt/GuaranteeEnsure.wxml'];else __wxAppCode__['packages/trade-buy/rt/assets-tee-extensions-guarantee-ensure-local/rt/GuaranteeEnsure.wxml'] = $gwx22_XC_55( './packages/trade-buy/rt/assets-tee-extensions-guarantee-ensure-local/rt/GuaranteeEnsure.wxml' );
	;__wxRoute = "packages/trade-buy/rt/assets-tee-extensions-guarantee-ensure-local/rt/GuaranteeEnsure";__wxRouteBegin = true;__wxAppCurrentFile__="packages/trade-buy/rt/assets-tee-extensions-guarantee-ensure-local/rt/GuaranteeEnsure.js";define("packages/trade-buy/rt/assets-tee-extensions-guarantee-ensure-local/rt/GuaranteeEnsure.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("PAod",Object.assign({},require("~/v.js").modules,{PAod:function(e,n,t){t.r(n);var a=t("YeA1"),r={props:{yzGuaranteeEnsureMt:Number},data:()=>({yzGuarantee:!1,itemList:[],icons:{deposit_paid:"https://b.yzcdn.cn/guarantee/gray/deposit_paid@3x.png",freight_insurance:"https://b.yzcdn.cn/guarantee/gray/freight_insurance@3x.png",free_pickup_return:"https://b.yzcdn.cn/guarantee/gray/free_pickup_return@3x.png",inferior_prod_return:"https://b.yzcdn.cn/guarantee/gray/inferior_prod_return@3x.png",overdue_return:"https://b.yzcdn.cn/guarantee/gray/overdue_return@3x.png",principal_cert_type:"https://b.yzcdn.cn/guarantee/gray/principal_cert_type@3x.png",persional_customer_service:"https://b.yzcdn.cn/guarantee/gray/persional_customer_service@3x.png",quality_guarantee:"https://b.yzcdn.cn/guarantee/gray/quality_guarantee@3x.png",priority_claims:"https://b.yzcdn.cn/guarantee/gray/priority_claims@3x.png",support_unconditional_return:"https://b.yzcdn.cn/guarantee/gray/support_unconditional_return@3x.png",quality_guarantee_satisfy:"https://b.yzcdn.cn/guarantee/gray/quality_guarantee@3x.png",quality_guarantee_unsatisfy:"https://b.yzcdn.cn/guarantee/gray/quality_guarantee@3x.png",after_sale_worry_free_satisfy:"https://b.yzcdn.cn/guarantee/gray/persional_customer_service@3x.png",after_sale_worry_free_unsatisfy:"https://b.yzcdn.cn/guarantee/gray/persional_customer_service@3x.png",damage_subsidy:"https://b.yzcdn.cn/guarantee/gray/overdue_return@3x.png",auto_delivery:"https://img01.yzcdn.cn/upload_files/2022/11/25/FuatP7Jo1fM_hs5EqJAAChIwiUus.png",can_refund:"https://img01.yzcdn.cn/upload_files/2022/11/25/Fioxb3dS6JZLn9-n_FGk2nPXwo9N.png",any_time_refund:"https://img01.yzcdn.cn/upload_files/2022/11/25/Fioxb3dS6JZLn9-n_FGk2nPXwo9N.png",merchant_quality_not_verified:"https://b.yzcdn.cn/guarantee/gray/quality_guarantee@3x.png",merchant_quality_verified:"https://b.yzcdn.cn/guarantee/gray/quality_guarantee@3x.png"},hideYzGuarantee:!1,logoAddYouzan:!1,guaranteeIcons:{}}),computed:{mt(){return this.yzGuaranteeEnsureMt?this.yzGuaranteeEnsureMt+"px":0},logo:()=>"//b.yzcdn.cn/security/fangxin-green.svg"},created(){Object(a.b)(this,["yzGuarantee","yzGuaranteeDocs"]),this.unwatchInfo=this.ctx.watch("yzGuaranteeInfo",e=>{var n;this.itemList=(null==e||null==(n=e.mainSupportContent)?void 0:n.slice(0,4))||[],this.hideYzGuarantee=null==e?void 0:e.hideYzGuarantee}),this.unwatchDocs=this.ctx.watch("yzGuaranteeDocs",e=>{var n;this.guaranteeIcons=(null==e||null==(n=e.icon)?void 0:n.gray)||this.icons})},destroyed(){this.unwatchInfo&&this.unwatchInfo(),this.unwatchDocs&&this.unwatchDocs()},ud:!0},u=t("9ZMt");n.default=u.default.component(r)}}));
},{isPage:false,isComponent:true,currentFile:'packages/trade-buy/rt/assets-tee-extensions-guarantee-ensure-local/rt/GuaranteeEnsure.js'});require("packages/trade-buy/rt/assets-tee-extensions-guarantee-ensure-local/rt/GuaranteeEnsure.js");