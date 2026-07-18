$gwx102_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_36 || [];
function gz$gwx102_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'address buy'])
Z([3,'label label-text'])
Z([3,'购买地址'])
Z([3,'content'])
Z([3,'types'])
Z([3,'clickSelectBuyAddressTypeSpecific'])
Z([a,[3,'type type-text '],[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'addressSection']],[3,'buy']],[3,'addressType']],[1,1]],[1,'active'],[1,'']]])
Z([3,' 指定地址 '])
Z([3,'clickSelectBuyAddressTypeNormal'])
Z([a,z[6][1],[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'addressSection']],[3,'buy']],[3,'addressType']],[1,2]],[1,'active'],[1,'']]])
Z([3,' 就近购买 '])
Z([[2,'==='],[[6],[[6],[[7],[3,'addressSection']],[3,'buy']],[3,'addressType']],[1,1]])
Z([3,'debounce'])
Z([3,'address-detail'])
Z([3,'toSendAddress-1000'])
Z([[2,'!'],[[6],[[6],[[7],[3,'addressSection']],[3,'buy']],[3,'address']]])
Z([a,[3,'placeholder-text flex-grow '],[[2,'?:'],[[7],[3,'addressError']],[1,'error'],[1,'']]])
Z([3,' 请选择购买地址 '])
Z([3,'type-text line-1 flex-grow'])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'addressSection']],[3,'buy']],[3,'poiName']],[[6],[[6],[[7],[3,'addressSection']],[3,'buy']],[3,'address']]]])
Z([3,'icon-more'])
Z([[6],[[6],[[7],[3,'addressSection']],[3,'buy']],[3,'errorTip']])
Z([3,'error-tip'])
Z([3,'margin-top: 10rpx'])
Z([a,[3,' '],[[6],[[6],[[7],[3,'addressSection']],[3,'buy']],[3,'errorTip']],[3,' ']])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_36=true;
var x=['./paotui/order/pages/orderBuy/components/addressBuy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_36_1()
var bM5=_n('view')
_rz(z,bM5,'class',0,e,s,gg)
var oN5=_n('text')
_rz(z,oN5,'class',1,e,s,gg)
var xO5=_oz(z,2,e,s,gg)
_(oN5,xO5)
_(bM5,oN5)
var oP5=_n('view')
_rz(z,oP5,'class',3,e,s,gg)
var hS5=_n('view')
_rz(z,hS5,'class',4,e,s,gg)
var oT5=_mz(z,'view',['bind:tap',5,'class',1],[],e,s,gg)
var cU5=_oz(z,7,e,s,gg)
_(oT5,cU5)
_(hS5,oT5)
var oV5=_mz(z,'view',['bind:tap',8,'class',1],[],e,s,gg)
var lW5=_oz(z,10,e,s,gg)
_(oV5,lW5)
_(hS5,oV5)
_(oP5,hS5)
var fQ5=_v()
_(oP5,fQ5)
if(_oz(z,11,e,s,gg)){fQ5.wxVkey=1
var aX5=_mz(z,'view',['bind:tap',12,'class',1,'data-tap-method',2],[],e,s,gg)
var tY5=_v()
_(aX5,tY5)
if(_oz(z,15,e,s,gg)){tY5.wxVkey=1
var eZ5=_n('view')
_rz(z,eZ5,'class',16,e,s,gg)
var b15=_oz(z,17,e,s,gg)
_(eZ5,b15)
_(tY5,eZ5)
}
else{tY5.wxVkey=2
var o25=_n('view')
_rz(z,o25,'class',18,e,s,gg)
var x35=_oz(z,19,e,s,gg)
_(o25,x35)
_(tY5,o25)
}
var o45=_n('view')
_rz(z,o45,'class',20,e,s,gg)
_(aX5,o45)
tY5.wxXCkey=1
_(fQ5,aX5)
}
var cR5=_v()
_(oP5,cR5)
if(_oz(z,21,e,s,gg)){cR5.wxVkey=1
var f55=_mz(z,'view',['class',22,'style',1],[],e,s,gg)
var c65=_oz(z,24,e,s,gg)
_(f55,c65)
_(cR5,f55)
}
fQ5.wxXCkey=1
cR5.wxXCkey=1
_(bM5,oP5)
_(r,bM5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/order/pages/orderBuy/components/addressBuy/index.wxml'] = [$gwx102_XC_36, './paotui/order/pages/orderBuy/components/addressBuy/index.wxml'];else __wxAppCode__['paotui/order/pages/orderBuy/components/addressBuy/index.wxml'] = $gwx102_XC_36( './paotui/order/pages/orderBuy/components/addressBuy/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['paotui/order/pages/orderBuy/components/addressBuy/index.wxss'] = setCssToHead([[2,"./paotui/ui/base.wxss"],".",[1],"placeholder{color:#c1c1c1}\n.",[1],"label-text{color:#333;font-size:",[0,32],";line-height:",[0,45],"}\n.",[1],"type-text{color:#333}\n.",[1],"placeholder-text,.",[1],"type-text{font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"placeholder-text{color:#999}\n.",[1],"highligh-tip{color:#ff8c28;font-size:",[0,24],";line-height:",[0,33],"}\n.",[1],"line-1{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"flex-grow{flex:1}\n.",[1],"icon-more{background:url(\x22//p1.meituan.net/paotui/kd058n0cjwc.png\x22) no-repeat 50%/cover;height:",[0,30],";width:",[0,30],"}\n.",[1],"error-tip{color:#fb4e44;font-size:",[0,24],"}\n.",[1],"mr{margin-left:auto}\n.",[1],"mr12{margin-right:",[0,12],"}\n.",[1],"mr6{margin-right:",[0,6],"}\n.",[1],"section{background:#fff;border-radius:",[0,3],";box-shadow:0 0 10px 0 rgba(0,0,0,.06);box-sizing:border-box;margin-bottom:",[0,20],";margin-left:",[0,20],";margin-right:",[0,20],";position:relative}\n.",[1],"content-section{border-radius:",[0,12],";box-shadow:0 ",[0,2]," ",[0,12]," 0 hsla(0,0%,8%,.1);display:flex;flex-direction:column;margin-top:",[0,42],";min-height:",[0,240],";padding-bottom:",[0,30],";padding-top:",[0,30],"}\n.",[1],"content-section .",[1],"over-tips{color:#ff4d2f;font-size:",[0,24],";margin-top:",[0,30],";text-align:center}\n.",[1],"address .",[1],"badge{font-size:",[0,24],"}\n.",[1],"address .",[1],"content{flex:1;min-width:0}\n.",[1],"address.",[1],"buy{border-bottom:",[0,1]," solid #e9e9e9}\n.",[1],"address.",[1],"buy .",[1],"address-detail{align-items:center;display:flex;flex-wrap:wrap;margin-top:",[0,30],"}\n.",[1],"address.",[1],"buy .",[1],"badge.",[1],"first{color:#ffb000}\n.",[1],"address.",[1],"buy .",[1],"badge.",[1],"second{color:#999}\n.",[1],"address .",[1],"type{margin-right:",[0,20],"}\n.",[1],"address .",[1],"type,.",[1],"address .",[1],"type::before{display:inline-block;position:relative;vertical-align:middle}\n.",[1],"address .",[1],"type::before{background:url(\x22//p0.meituan.net/paotui/kd059lxrqw7.png\x22) no-repeat 50%/cover;content:\x22\x22;height:",[0,32],";top:-2px;width:",[0,32],"}\n.",[1],"address .",[1],"type.",[1],"active::before{background:url(\x22//p1.meituan.net/paotui/kd05a55j1ra.png\x22) no-repeat 50%/cover}\n.",[1],"address .",[1],"content .",[1],"placeholder.",[1],"error{color:#fb4e44}\n.",[1],"address.",[1],"buy .",[1],"address-detail .",[1],"arrow{margin-left:auto}\n.",[1],"address{color:#333;display:flex;font-size:",[0,28],";margin-left:",[0,30],";margin-right:",[0,30],";padding-bottom:",[0,30],";padding-top:",[0,30],"}\n.",[1],"address .",[1],"label{margin-right:",[0,20],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./paotui/order/pages/orderBuy/components/addressBuy/index.wxss:1:734)",{path:"./paotui/order/pages/orderBuy/components/addressBuy/index.wxss"});
}