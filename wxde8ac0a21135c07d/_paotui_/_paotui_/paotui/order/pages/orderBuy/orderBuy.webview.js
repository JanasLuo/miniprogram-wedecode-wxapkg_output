$gwx102_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_45 || [];
function gz$gwx102_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-buy'])
Z([[7],[3,'orderBuyStyle']])
Z([[2,'!'],[[7],[3,'isLogin']]])
Z([3,'debounce'])
Z([3,'auth-layer'])
Z([3,'authLogin-1000'])
Z([[2,'||'],[[2,'+'],[[2,'||'],[[6],[[6],[[7],[3,'addressSection']],[3,'recipient']],[3,'address']],[1,'']],[[2,'||'],[[6],[[6],[[7],[3,'addressSection']],[3,'recipient']],[3,'houseNumber']],[1,'']]],[1,'请选择收货地址']])
Z([3,'toReceiveAddress'])
Z([3,'getNavigationBarHeight'])
Z([3,'goBack'])
Z([[7],[3,'headerOpacity']])
Z([3,'address-area'])
Z([3,'section address-section'])
Z([3,'agreementDialogCancel'])
Z([3,'agreementDialogConfirm'])
Z([[7],[3,'businessType']])
Z([[7],[3,'showAgreementDialog']])
Z([3,'clickMedicineCancel'])
Z([1,true])
Z([1,false])
Z([[6],[[7],[3,'medicine']],[3,'show']])
Z([[6],[[7],[3,'medicine']],[3,'slideStatus']])
Z([3,'z-index: 2300'])
Z([3,'slideContent'])
Z(z[23])
Z([[6],[[7],[3,'submitResponceMedicine']],[3,'buttonMsg']])
Z([[6],[[7],[3,'submitResponceMedicine']],[3,'logoUrl']])
Z([[6],[[7],[3,'submitResponceMedicine']],[3,'tipMsg']])
Z([3,'continueOrder'])
Z([1,2])
Z([3,'questionnaire-modal'])
Z([3,'normalBuyPreview'])
Z([3,'subscribe-mask'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_45=true;
var x=['./paotui/order/pages/orderBuy/orderBuy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_45_1()
var xQ0=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oR0=_v()
_(xQ0,oR0)
if(_oz(z,2,e,s,gg)){oR0.wxVkey=1
var fS0=_mz(z,'button',['bind:tap',3,'class',1,'data-tap-method',2],[],e,s,gg)
_(oR0,fS0)
}
var cT0=_mz(z,'customer-header',['address',6,'bind:action',1,'bind:get-navigation-bar-height',2,'bind:go-back',3,'opacity',4],[],e,s,gg)
_(xQ0,cT0)
var hU0=_n('address-area')
_rz(z,hU0,'id',11,e,s,gg)
_(xQ0,hU0)
var oV0=_n('good-discription')
_(xQ0,oV0)
var cW0=_n('view')
_rz(z,cW0,'class',12,e,s,gg)
var oX0=_n('address-buy')
_(cW0,oX0)
var lY0=_n('predict-price')
_(cW0,lY0)
_(xQ0,cW0)
var aZ0=_n('cost')
_(xQ0,aZ0)
var t10=_n('receipt')
_(xQ0,t10)
var e20=_n('submit')
_(xQ0,e20)
var b30=_mz(z,'agreement-dialog',['bind:click-cancel',13,'bind:click-confirm',1,'businessType',2,'show',3],[],e,s,gg)
_(xQ0,b30)
var o40=_mz(z,'foot-slide',['bind:click-cancel',17,'disableRight',1,'hasSubmit',2,'show',3,'slideStatus',4,'style',5],[],e,s,gg)
var x50=_mz(z,'view',['class',23,'slot',1],[],e,s,gg)
var o60=_mz(z,'medicine-content',['buttonMsg',25,'logoUrl',1,'tipMsg',2],[],e,s,gg)
_(x50,o60)
_(o40,x50)
_(xQ0,o40)
var f70=_mz(z,'questionnaire-modal',['bind:continue-order',28,'businessType',1,'id',2,'pageKey',3],[],e,s,gg)
_(xQ0,f70)
var c80=_n('subscribe-mask')
_rz(z,c80,'id',32,e,s,gg)
_(xQ0,c80)
oR0.wxXCkey=1
_(r,xQ0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/order/pages/orderBuy/orderBuy.wxml'] = [$gwx102_XC_45, './paotui/order/pages/orderBuy/orderBuy.wxml'];else __wxAppCode__['paotui/order/pages/orderBuy/orderBuy.wxml'] = $gwx102_XC_45( './paotui/order/pages/orderBuy/orderBuy.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['paotui/order/pages/orderBuy/orderBuy.wxss'] = setCssToHead([[2,"./paotui/ui/page.wxss"],[2,"./paotui/ui/base.wxss"],".",[1],"placeholder{color:#c1c1c1}\n.",[1],"label-text{color:#333;font-size:",[0,32],";line-height:",[0,45],"}\n.",[1],"type-text{color:#333}\n.",[1],"placeholder-text,.",[1],"type-text{font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"placeholder-text{color:#999}\n.",[1],"highligh-tip{color:#ff8c28;font-size:",[0,24],";line-height:",[0,33],"}\n.",[1],"line-1{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"flex-grow{flex:1}\n.",[1],"icon-more{background:url(\x22//p1.meituan.net/paotui/kd058n0cjwc.png\x22) no-repeat 50%/cover;height:",[0,30],";width:",[0,30],"}\n.",[1],"error-tip{color:#fb4e44;font-size:",[0,24],"}\n.",[1],"mr{margin-left:auto}\n.",[1],"mr12{margin-right:",[0,12],"}\n.",[1],"mr6{margin-right:",[0,6],"}\n.",[1],"section{background:#fff;border-radius:",[0,3],";box-shadow:0 0 10px 0 rgba(0,0,0,.06);box-sizing:border-box;margin-bottom:",[0,20],";margin-left:",[0,20],";margin-right:",[0,20],";position:relative}\n.",[1],"content-section{border-radius:",[0,12],";box-shadow:0 ",[0,2]," ",[0,12]," 0 hsla(0,0%,8%,.1);display:flex;flex-direction:column;margin-top:",[0,42],";min-height:",[0,240],";padding-bottom:",[0,30],";padding-top:",[0,30],"}\n.",[1],"content-section .",[1],"over-tips{color:#ff4d2f;font-size:",[0,24],";margin-top:",[0,30],";text-align:center}\n.",[1],"order-buy{background-color:#f4f4f4;bottom:0;box-sizing:border-box;display:flex;flex-direction:column;left:0;padding-bottom:",[0,230],";position:relative;right:0}\n.",[1],"address-section{border-radius:",[0,12],"}\n.",[1],"auth-layer{height:100%;left:0;opacity:0;position:absolute;top:0;width:100%;z-index:1}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./paotui/order/pages/orderBuy/orderBuy.wxss:1:734)",{path:"./paotui/order/pages/orderBuy/orderBuy.wxss"});
}