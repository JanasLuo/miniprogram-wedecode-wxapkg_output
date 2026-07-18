$gwx1_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_43 || [];
function gz$gwx1_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'flower-block'])
Z([3,'flower-row flower-row-phone flower-row-border'])
Z([3,'您的电话'])
Z([3,'flower-phone-content'])
Z([[2,'&&'],[[7],[3,'phoneCodeOptions']],[[2,'>'],[[6],[[7],[3,'phoneCodeOptions']],[3,'length']],[1,1]]])
Z([3,'onOpenFollowerTelPrefix'])
Z([[7],[3,'flowerPhonePrefix']])
Z([1,false])
Z([3,'onBlurPhone'])
Z(z[8])
Z([3,'onInputChange'])
Z([[7],[3,'isFlowerFocus']])
Z([3,'11'])
Z([3,'必填，方便商家与您及时沟通'])
Z([3,'color: #999;'])
Z([a,[3,'width: '],[[2,'?:'],[[7],[3,'_flowerPhone']],[1,190],[1,370]],[3,'rpx']])
Z([3,'number'])
Z([[7],[3,'flowerPhone']])
Z([3,'flower-row flower-row-msg'])
Z([3,'贺卡内容'])
Z([3,'onBlurMessage'])
Z(z[20])
Z([3,'onInputMessage'])
Z([3,'done'])
Z([3,'50'])
Z([3,'选填，填写贺卡文字'])
Z(z[14])
Z([3,'text'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_43=true;
var x=['./package/preview/flower-phone/flower-phone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_43_1()
var h92B=_n('view')
_rz(z,h92B,'class',0,e,s,gg)
var o02B=_n('view')
_rz(z,o02B,'class',1,e,s,gg)
var cA3B=_n('text')
var oB3B=_oz(z,2,e,s,gg)
_(cA3B,oB3B)
_(o02B,cA3B)
var lC3B=_n('view')
_rz(z,lC3B,'class',3,e,s,gg)
var aD3B=_v()
_(lC3B,aD3B)
if(_oz(z,4,e,s,gg)){aD3B.wxVkey=1
var tE3B=_mz(z,'select-phone-prefix',['bindonOpenPrefixModal',5,'currPrefix',1,'needShowModal',2],[],e,s,gg)
_(aD3B,tE3B)
}
var eF3B=_mz(z,'input',['bindblur',8,'bindconfirm',1,'bindinput',2,'focus',3,'maxlength',4,'placeholder',5,'placeholderStyle',6,'style',7,'type',8,'value',9],[],e,s,gg)
_(lC3B,eF3B)
aD3B.wxXCkey=1
aD3B.wxXCkey=3
_(o02B,lC3B)
_(h92B,o02B)
var bG3B=_n('view')
_rz(z,bG3B,'class',18,e,s,gg)
var oH3B=_n('text')
var xI3B=_oz(z,19,e,s,gg)
_(oH3B,xI3B)
_(bG3B,oH3B)
var oJ3B=_mz(z,'input',['bindblur',20,'bindconfirm',1,'bindinput',2,'confirmType',3,'maxlength',4,'placeholder',5,'placeholderStyle',6,'type',7],[],e,s,gg)
_(bG3B,oJ3B)
_(h92B,bG3B)
_(r,h92B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/flower-phone/flower-phone.wxml'] = [$gwx1_XC_43, './package/preview/flower-phone/flower-phone.wxml'];else __wxAppCode__['package/preview/flower-phone/flower-phone.wxml'] = $gwx1_XC_43( './package/preview/flower-phone/flower-phone.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['package/preview/flower-phone/flower-phone.wxss'] = setCssToHead([".",[1],"flower-block{background:#fff;font-size:",[0,28],";margin-bottom:",[0,20],"}\n.",[1],"flower-row{align-items:center;color:#333;display:flex;justify-content:center;padding:",[0,30]," ",[0,20],"}\n.",[1],"flower-row-border{border-bottom:",[0,1]," solid #e4e4e4;display:flex;justify-content:space-between}\n.",[1],"flower-row-phone wx-input{text-align:right}\n.",[1],"flower-row-msg wx-input{flex:1;margin-left:",[0,40],";text-align:right}\n.",[1],"flower-phone-content{display:flex}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./package/preview/flower-phone/flower-phone.wxss:1:317)",{path:"./package/preview/flower-phone/flower-phone.wxss"});
}