$gwx72_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_65 || [];
function gz$gwx72_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z(z[0])
Z([3,'half-modal'])
Z([[7],[3,'modalData']])
Z([3,'passenger-list-container'])
Z([3,'passenger-list'])
Z([3,'index'])
Z([3,'passenger'])
Z([[7],[3,'passengerList']])
Z([[6],[[7],[3,'passenger']],[3,'credentialsIdNo']])
Z([a,[3,'passenger-item '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'passengerList']],[3,'length']],[1,1]]]],[1,'passenger-item-only'],[1,'']]])
Z([a,[3,'passenger-info '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'passengerList']],[3,'length']],[1,1]]]],[1,'passenger-info-only'],[1,'']]])
Z([3,'passenger-name'])
Z([a,[[6],[[7],[3,'passenger']],[3,'passengerName']]])
Z([3,'passenger-type'])
Z([a,[[6],[[7],[3,'passenger']],[3,'passengerTypeName']]])
Z([3,'passenger-id'])
Z([a,[3,'身份证号：'],[[2,'||'],[[6],[[7],[3,'passenger']],[3,'credentialsIdNo']],[1,'同行乘车人身份证']]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_65=true;
var x=['./bus-miniprogram/pages/order-detail/components/passengers/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_65_1()
var o87B=_mz(z,'half-modal',['bind:hideModalHandler',0,'bind:rightbtnhandler',1,'id',1,'modalData',2],[],e,s,gg)
var f97B=_n('view')
_rz(z,f97B,'class',4,e,s,gg)
var c07B=_n('view')
_rz(z,c07B,'class',5,e,s,gg)
var hA8B=_v()
_(c07B,hA8B)
var oB8B=function(oD8B,cC8B,lE8B,gg){
var tG8B=_n('view')
_rz(z,tG8B,'class',10,oD8B,cC8B,gg)
var eH8B=_n('view')
_rz(z,eH8B,'class',11,oD8B,cC8B,gg)
var bI8B=_n('view')
_rz(z,bI8B,'class',12,oD8B,cC8B,gg)
var oJ8B=_n('text')
var xK8B=_oz(z,13,oD8B,cC8B,gg)
_(oJ8B,xK8B)
_(bI8B,oJ8B)
var oL8B=_n('text')
_rz(z,oL8B,'class',14,oD8B,cC8B,gg)
var fM8B=_oz(z,15,oD8B,cC8B,gg)
_(oL8B,fM8B)
_(bI8B,oL8B)
_(eH8B,bI8B)
var cN8B=_n('view')
_rz(z,cN8B,'class',16,oD8B,cC8B,gg)
var hO8B=_oz(z,17,oD8B,cC8B,gg)
_(cN8B,hO8B)
_(eH8B,cN8B)
_(tG8B,eH8B)
_(lE8B,tG8B)
return lE8B
}
hA8B.wxXCkey=2
_2z(z,8,oB8B,e,s,gg,hA8B,'passenger','index','{{passenger.credentialsIdNo}}')
_(f97B,c07B)
_(o87B,f97B)
_(r,o87B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/passengers/index.wxml'] = [$gwx72_XC_65, './bus-miniprogram/pages/order-detail/components/passengers/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/passengers/index.wxml'] = $gwx72_XC_65( './bus-miniprogram/pages/order-detail/components/passengers/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['bus-miniprogram/pages/order-detail/components/passengers/index.wxss'] = setCssToHead([".",[1],"passenger-list-container{background:#fff;border-radius:",[0,26],";margin-top:",[0,55],";padding-bottom:",[0,40],";padding-left:",[0,36],"}\n.",[1],"passenger-list .",[1],"passenger-item{display:block}\n.",[1],"passenger-list .",[1],"passenger-item:not(:first-child){padding-top:",[0,30],"}\n.",[1],"passenger-list .",[1],"passenger-item{border-bottom:",[0,1]," solid rgba(0,0,0,.12)}\n.",[1],"passenger-list .",[1],"passenger-item-only{border-bottom:none}\n.",[1],"passenger-list .",[1],"passenger-info{padding-bottom:",[0,30],"}\n.",[1],"passenger-list .",[1],"passenger-info-only{padding-bottom:",[0,12],"}\n.",[1],"passenger-list .",[1],"passenger-info .",[1],"passenger-id{color:rgba(0,0,0,.42);font-family:PingFang SC;font-size:",[0,24],";font-weight:400;line-height:",[0,33],";margin-top:",[0,6],";text-align:left}\n.",[1],"passenger-list .",[1],"passenger-info .",[1],"passenger-name{align-items:center;color:rgba(0,0,0,.84);display:flex;font-family:PingFang SC;font-size:",[0,30],";font-weight:500;line-height:",[0,42],"}\n.",[1],"passenger-list .",[1],"passenger-info .",[1],"passenger-type{border:",[0,1]," solid rgba(0,0,0,.24);border-radius:",[0,6],";box-sizing:border-box;color:rgba(0,0,0,.6);font-family:PingFangSC-Regular;font-size:",[0,22],";height:",[0,42],";line-height:",[0,22],";margin-left:",[0,12],";padding:",[0,10],";text-align:center}\n",],undefined,{path:"./bus-miniprogram/pages/order-detail/components/passengers/index.wxss"});
}