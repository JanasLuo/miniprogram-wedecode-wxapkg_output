$gwx66_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_40 || [];
function gz$gwx66_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showGoodsRanking']])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'dddec'])
Z([[8],'tap',[[8],'en',[1,'jumpPage']]])
Z([1,true])
Z([3,'title'])
Z(z[1])
Z([3,'c6a126'])
Z([[2,'?:'],[[6],[[7],[3,'cloudConfig']],[3,'rankingIconUrl']],[[6],[[7],[3,'cloudConfig']],[3,'rankingIconUrl']],[[7],[3,'rankingIconUrl']]])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_40=true;
var x=['./packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_40_1()
var a6I=_v()
_(r,a6I)
if(_oz(z,0,e,s,gg)){a6I.wxVkey=1
var t7I=_mz(z,'b',['bind:_init',1,'bind:tap',1,'border',2,'customClass',3,'data-t',4,'isLink',5],[],e,s,gg)
var e8I=_n('view')
_rz(z,e8I,'slot',7,e,s,gg)
var b9I=_mz(z,'a',['bind:_init',8,'class',1,'name',2],[],e,s,gg)
_(e8I,b9I)
_(t7I,e8I)
_(a6I,t7I)
}
a6I.wxXCkey=1
a6I.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml'] = [$gwx66_XC_40, './packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml'] = $gwx66_XC_40( './packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.wxml' );
	;__wxRoute = "packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.js";define("packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("kYZp",Object.assign({},require("~/v.js").modules,{kYZp:function(o,n,i){i.r(n);var s=i("YeA1"),e=i("KDJo"),t=i("2xJD"),d={name:"goods-ranking",props:{cloudConfig:{type:Object,default:()=>({})}},data:()=>({kdtId:0,offlineId:0,goodsExtendInfo:{},shopConfig:{},shopMetaInfo:{},rankingIconUrl:"https://b.yzcdn.cn/public_files/1f015e822f082da52bb6516abfedc9ea.png"}),computed:{ranking(){var o,n;return(null==(o=this.goodsExtendInfo)||null==(n=o.HOT_RECOMMEND)?void 0:n.ranking)||0},isSimplifiedWsc(){var o;return(null==(o=this.shopConfig)?void 0:o.isSimplifiedWsc)||!1},showPersonalRecommendGoods(){var o;return(null==(o=this.shopConfig)?void 0:o.showPersonalRecommendGoods)||!1},showGoodsRanking(){var o=Object(e.e)(this.shopMetaInfo)||Object(t.d)(this.shopMetaInfo);return!this.hideGoodsRanking()&&!!Number(this.showPersonalRecommendGoods)&&this.ranking>0&&this.ranking<=20&&o&&!Number(this.isSimplifiedWsc)}},watch:{ranking(o){this.ctx.data.ranking=o},showGoodsRanking(o){this.ctx.data.showGoodsRanking=o}},created(){Object(s.b)(this,["kdtId","offlineId","goodsExtendInfo","shopConfig","shopMetaInfo"])},methods:{jumpPage(){this.ctx.dmc.navigate("GoodsShowcaseRanking",{kdtId:this.kdtId,oid:this.offlineId})},hideGoodsRanking:()=>!1},ud:!0},a=i("9ZMt");n.default=a.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.js'});require("packages/goods-main/rt/ext-tee-wsc-goods-goods-ranking-block-local/rt/Main.js");