$gwx53_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_8 || [];
function gz$gwx53_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleModalClick'])
Z([3,'replace-pay-modal'])
Z([3,'modal-content'])
Z([3,'user-avatar'])
Z([[2,'||'],[[7],[3,'avatarurl']],[[7],[3,'userAvatar']]])
Z([3,'title'])
Z([a,[[7],[3,'title']]])
Z([3,'replay-pay-price'])
Z([3,'price-symbol'])
Z([3,'¥'])
Z([a,[[7],[3,'price']]])
Z([3,'replay-pay-rules'])
Z([[7],[3,'text']])
Z([3,'id'])
Z([a,[[7],[3,'item']]])
Z([3,'handleBtnClick'])
Z([3,'share-pay-btn'])
Z([3,'share'])
Z([3,'wechat-logo'])
Z([3,'https://p0.meituan.net/travelcube/c6d807d803c643b157d7c86f6628a3101448.png'])
Z([3,'发给微信好友支付'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_8=true;
var x=['./food/components/replace-pay-modal/replace-pay-modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_8_1()
var l7G=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var a8G=_n('view')
_rz(z,a8G,'class',2,e,s,gg)
var t9G=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(a8G,t9G)
var e0G=_n('view')
_rz(z,e0G,'class',5,e,s,gg)
var bAH=_oz(z,6,e,s,gg)
_(e0G,bAH)
_(a8G,e0G)
var oBH=_n('view')
_rz(z,oBH,'class',7,e,s,gg)
var xCH=_n('text')
_rz(z,xCH,'class',8,e,s,gg)
var oDH=_oz(z,9,e,s,gg)
_(xCH,oDH)
_(oBH,xCH)
var fEH=_oz(z,10,e,s,gg)
_(oBH,fEH)
_(a8G,oBH)
var cFH=_n('view')
_rz(z,cFH,'class',11,e,s,gg)
var hGH=_v()
_(cFH,hGH)
var oHH=function(oJH,cIH,lKH,gg){
var tMH=_n('view')
var eNH=_oz(z,14,oJH,cIH,gg)
_(tMH,eNH)
_(lKH,tMH)
return lKH
}
hGH.wxXCkey=2
_2z(z,12,oHH,e,s,gg,hGH,'item','index','id')
_(a8G,cFH)
var bOH=_mz(z,'button',['catchtap',15,'class',1,'openType',2],[],e,s,gg)
var oPH=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(bOH,oPH)
var xQH=_n('text')
var oRH=_oz(z,20,e,s,gg)
_(xQH,oRH)
_(bOH,xQH)
_(a8G,bOH)
_(l7G,a8G)
_(r,l7G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_8";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/components/replace-pay-modal/replace-pay-modal.wxml'] = [$gwx53_XC_8, './food/components/replace-pay-modal/replace-pay-modal.wxml'];else __wxAppCode__['food/components/replace-pay-modal/replace-pay-modal.wxml'] = $gwx53_XC_8( './food/components/replace-pay-modal/replace-pay-modal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['food/components/replace-pay-modal/replace-pay-modal.wxss'] = setCssToHead([".",[1],"replace-pay-modal{background:rgba(88,89,91,.9);top:0;z-index:9}\n.",[1],"modal-content,.",[1],"replace-pay-modal{bottom:0;left:0;position:fixed;right:0}\n.",[1],"modal-content{background:#fff;border-radius:",[0,20]," ",[0,20]," 0 0;color:#333;font-family:PingFangSC-Regular;font-size:",[0,24],";line-height:",[0,33],";padding:",[0,40],";text-align:center}\n.",[1],"user-avatar{border-radius:50%;height:",[0,90],";margin-bottom:",[0,16],";width:",[0,90],"}\n.",[1],"title{color:#333;font-family:PingFangSC-Regular;font-size:",[0,24],";line-height:",[0,33],"}\n.",[1],"replay-pay-price{color:#ff4b10;font-family:DIN-Bold;font-size:",[0,68],";line-height:",[0,83],";margin-top:",[0,55],"}\n.",[1],"price-symbol{color:#ff4b10;font-family:PingFangSC-Semibold;font-size:",[0,36],";line-height:",[0,50],";margin-right:",[0,8],"}\n.",[1],"replay-pay-rules{color:#b6b6b6;font-family:PingFangSC-Regular;font-size:",[0,24],";line-height:",[0,44],";margin-top:",[0,57],";text-align:left}\n.",[1],"share-pay-btn{background-image:linear-gradient(45deg,#ff8225,#ff4b10);border-radius:",[0,44],";color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,32],";height:",[0,88],";line-height:",[0,88],";margin-top:",[0,30],"}\n.",[1],"wechat-logo{height:",[0,32],";margin-right:",[0,10],";margin-top:",[0,-6],";vertical-align:middle;width:",[0,40],"}\n",],undefined,{path:"./food/components/replace-pay-modal/replace-pay-modal.wxss"});
}