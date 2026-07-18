$gwx3_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_30 || [];
function gz$gwx3_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([3,'bindChange'])
Z([3,'list__box'])
Z([[7],[3,'items']])
Z([3,'seriesid'])
Z([3,'seriesClick'])
Z([3,'list__item'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[2,'!'],[[7],[3,'isEditing']]])
Z([[6],[[7],[3,'item']],[3,'carnum']])
Z([a,[3,'checkImg '],[[2,'?:'],[[7],[3,'isEditing']],[1,'checkImg--editing'],[1,'']]])
Z([a,[3,'/image/icon-checkbox-'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'checked']],[1,'light'],[1,'dark']],[3,'.png']])
Z([a,[3,'content '],[[2,'?:'],[[7],[3,'isEditing']],[1,'content--editing'],[1,'']]])
Z([3,'series-img'])
Z([[6],[[7],[3,'item']],[3,'carimg']])
Z([3,'content__info'])
Z([3,'content__name'])
Z([a,[[6],[[7],[3,'item']],[3,'seriesname']]])
Z([3,'content__price'])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'您暂时没有收藏任何车系'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_30=true;
var x=['./view/collect/component/series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_30_1()
var tM0=_v()
_(r,tM0)
if(_oz(z,0,e,s,gg)){tM0.wxVkey=1
var eN0=_mz(z,'checkbox-group',['bindchange',1,'class',1],[],e,s,gg)
var bO0=_v()
_(eN0,bO0)
var oP0=function(oR0,xQ0,fS0,gg){
var hU0=_mz(z,'label',['bindtap',5,'class',1,'data-item',2],[],oR0,xQ0,gg)
var oV0=_mz(z,'checkbox',['hidden',-1,'checked',8,'disabled',1,'value',2],[],oR0,xQ0,gg)
_(hU0,oV0)
var cW0=_mz(z,'image',['class',11,'src',1],[],oR0,xQ0,gg)
_(hU0,cW0)
var oX0=_n('view')
_rz(z,oX0,'class',13,oR0,xQ0,gg)
var lY0=_mz(z,'image',['class',14,'src',1],[],oR0,xQ0,gg)
_(oX0,lY0)
var aZ0=_n('view')
_rz(z,aZ0,'class',16,oR0,xQ0,gg)
var t10=_n('view')
_rz(z,t10,'class',17,oR0,xQ0,gg)
var e20=_oz(z,18,oR0,xQ0,gg)
_(t10,e20)
_(aZ0,t10)
var b30=_n('view')
_rz(z,b30,'class',19,oR0,xQ0,gg)
var o40=_oz(z,20,oR0,xQ0,gg)
_(b30,o40)
_(aZ0,b30)
_(oX0,aZ0)
_(hU0,oX0)
_(fS0,hU0)
return fS0
}
bO0.wxXCkey=2
_2z(z,3,oP0,e,s,gg,bO0,'item','index','seriesid')
_(tM0,eN0)
}
else if(_oz(z,21,e,s,gg)){tM0.wxVkey=2
var x50=_n('list-nodata')
_rz(z,x50,'text',22,e,s,gg)
_(tM0,x50)
}
tM0.wxXCkey=1
tM0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/collect/component/series/index.wxml'] = [$gwx3_XC_30, './view/collect/component/series/index.wxml'];else __wxAppCode__['view/collect/component/series/index.wxml'] = $gwx3_XC_30( './view/collect/component/series/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['view/collect/component/series/index.wxss'] = setCssToHead([[2,"./view/collect/style.wxss"],".",[1],"content{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"series-img{height:",[0,140],";margin-right:",[0,34],";width:",[0,186],"}\n.",[1],"content__info{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,32],";font-weight:700;-webkit-justify-content:center;justify-content:center}\n.",[1],"content__name{color:#333}\n.",[1],"content__price{color:#f9712c;margin-top:",[0,22],"}\n",],undefined,{path:"./view/collect/component/series/index.wxss"});
}