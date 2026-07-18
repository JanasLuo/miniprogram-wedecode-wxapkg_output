var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/release/SmsComp/SmsComp',{"component":true,"usingComponents":{"code-input":"./code-input/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/release/SmsComp/code-input/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/release/countdown/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/release/directpay/index',{"component":true,"usingComponents":{"sms-comp":"../SmsComp/SmsComp","detail-comp":"../orderDetail/index","nav-bar":"/cwx/component/navbar/navbar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/release/holdpay/index',{"component":true,"usingComponents":{"count-down":"../countdown/index","nav-bar":"/cwx/component/navbar/navbar","sms-comp":"../SmsComp/SmsComp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/release/holdpayDetail/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/release/orderDetail/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/release/paywallet/paywallet',{"component":true,"usingComponents":{"sms-comp":"../SmsComp/SmsComp","nav-bar":"/cwx/component/navbar/navbar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/release/wxpay/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/stable/SmsComp/SmsComp',{"component":true,"usingComponents":{"code-input":"./code-input/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/stable/SmsComp/code-input/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/stable/countdown/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/stable/directpay/index',{"component":true,"usingComponents":{"sms-comp":"../SmsComp/SmsComp","detail-comp":"../orderDetail/index","nav-bar":"/cwx/component/navbar/navbar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/stable/holdpay/index',{"component":true,"usingComponents":{"count-down":"../countdown/index","nav-bar":"/cwx/component/navbar/navbar","sms-comp":"../SmsComp/SmsComp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/stable/holdpayDetail/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/stable/orderDetail/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/stable/paywallet/paywallet',{"component":true,"usingComponents":{"sms-comp":"../SmsComp/SmsComp","nav-bar":"/cwx/component/navbar/navbar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/component/stable/wxpay/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/directpay/index',{"navigationBarTitleText":"安全收银台","backgroundTextStyle":"dark","navigationStyle":"custom","usingComponents":{"stable-directpay":"../component/stable/directpay/index","release-directpay":"../component/release/directpay/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/holdpay/index',{"navigationBarTitleText":"微信授权","backgroundTextStyle":"dark","navigationStyle":"custom","usingComponents":{"stable-holdpay":"../component/stable/holdpay/index","release-holdpay":"../component/release/holdpay/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/holdpayDetail/index',{"navigationBarTitleText":"订单详情","usingComponents":{"stable-holdpay-detail":"../component/stable/holdpayDetail/index","release-holdpay-detail":"../component/release/holdpayDetail/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/payWebview/index',{"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","usingComponents":{"shareFloat":"/cwx/component/shareFloat/shareFloat","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/paywallet/paywallet',{"component":true,"navigationBarTitleText":"钱包支付","navigationStyle":"custom","usingComponents":{"stable-paywallet":"../component/stable/paywallet/paywallet","release-paywallet":"../component/release/paywallet/paywallet","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/paynew/wxPay/index',{"navigationBarTitleText":"安全收银台","backgroundTextStyle":"dark","usingComponents":{"release-wxpay":"../component/release/wxpay/index","stable-wxpay":"../component/stable/wxpay/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addTemplateDependencies("pages/paynew/payWebview/index",["cwx/component/cwebview/cwebshare"]);__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("__COMMON__",["pages/paynew/component/release/directpay/index.wxs","pages/paynew/component/stable/directpay/index.wxs"]);__wxCodeSpace__.initializeCodeChunk("pages/paynew/chunk_0",["pages/paynew/component/release/SmsComp/SmsComp","pages/paynew/component/release/SmsComp/code-input/index","pages/paynew/component/stable/SmsComp/SmsComp","pages/paynew/component/stable/SmsComp/code-input/index"]);__wxCodeSpace__.initializeCodeChunk("pages/paynew/chunk_1",["pages/paynew/component/release/countdown/index","pages/paynew/component/release/holdpay/index","pages/paynew/component/stable/countdown/index","pages/paynew/component/stable/holdpay/index","pages/paynew/holdpay/index"]);__wxCodeSpace__.initializeCodeChunk("pages/paynew/chunk_2",["pages/paynew/component/release/directpay/index","pages/paynew/component/release/orderDetail/index","pages/paynew/component/stable/directpay/index","pages/paynew/component/stable/orderDetail/index","pages/paynew/directpay/index"]);__wxCodeSpace__.initializeCodeChunk("pages/paynew/chunk_3",["pages/paynew/component/release/holdpayDetail/index","pages/paynew/component/stable/holdpayDetail/index","pages/paynew/holdpayDetail/index"]);__wxCodeSpace__.initializeCodeChunk("pages/paynew/chunk_4",["pages/paynew/component/release/paywallet/paywallet","pages/paynew/component/stable/paywallet/paywallet","pages/paynew/paywallet/paywallet"]);__wxCodeSpace__.initializeCodeChunk("pages/paynew/chunk_5",["pages/paynew/component/release/wxpay/index","pages/paynew/component/stable/wxpay/index","pages/paynew/wxPay/index"]);__wxCodeSpace__.initializeCodeChunk("pages/paynew/chunk_6",["pages/paynew/payWebview/index"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx38 || [];
__WXML_GLOBAL__.ops_set.$gwx38=z;
__WXML_GLOBAL__.ops_init.$gwx38=true;
var nv_require=function(){var nnm={"p_./pages/paynew/component/release/directpay/index.wxs":np_0,"p_./pages/paynew/component/stable/directpay/index.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/paynew/component/release/directpay/index.wxml']={};
f_['./pages/paynew/component/release/directpay/index.wxml']['util'] =f_['./pages/paynew/component/release/directpay/index.wxs'] || nv_require("p_./pages/paynew/component/release/directpay/index.wxs");
f_['./pages/paynew/component/release/directpay/index.wxml']['util']();

f_['./pages/paynew/component/release/directpay/index.wxs'] = nv_require("p_./pages/paynew/component/release/directpay/index.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_isNoEmptyObject(nv_obj){if (nv_obj === null || nv_obj === undefined){return(false)};if (nv_JSON.nv_stringify(nv_obj) == '{}'){return(false)};return(true)};nv_module.nv_exports = ({nv_isNoEmptyObject:nv_isNoEmptyObject,});return nv_module.nv_exports;}

f_['./pages/paynew/component/stable/directpay/index.wxml']={};
f_['./pages/paynew/component/stable/directpay/index.wxml']['util'] =f_['./pages/paynew/component/stable/directpay/index.wxs'] || nv_require("p_./pages/paynew/component/stable/directpay/index.wxs");
f_['./pages/paynew/component/stable/directpay/index.wxml']['util']();

f_['./pages/paynew/component/stable/directpay/index.wxs'] = nv_require("p_./pages/paynew/component/stable/directpay/index.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_isNoEmptyObject(nv_obj){if (nv_obj === null || nv_obj === undefined){return(false)};if (nv_JSON.nv_stringify(nv_obj) == '{}'){return(false)};return(true)};nv_module.nv_exports = ({nv_isNoEmptyObject:nv_isNoEmptyObject,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx38();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/paynew/component/release/SmsComp/SmsController.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkSms=function(e){return g.apply(this,arguments)},exports.sendSms=function(e){return m.apply(this,arguments)};var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../payMidstage"),r=t.Business.sendUbtWrap,c=t.Business.getMerchantId,o=t.Util.CreateGuid,s=t.payLib.initPwdAuth,i=t.payLib.pwdAuthSendSms,a=t.payLib.pwdAuth,u={},d="",h="",p="ctrip_pay_mini_pwdcheck_wx",w={cwx:t.cwx,env:t.__global.env,subEnv:"fat18",nonPci:!0},f=!1;function x(){return l.apply(this,arguments)}function l(){return(l=n(e().mark((function n(){var c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("Cno"),h=o(),c={requestId:h,sourceToken:u.payToken,authType:1,source:p},t.cwx.showLoading({title:"发送短信",mask:!0}),e.abrupt("return",new Promise((function(e){wx.j("Z7Z"),u.isCftAccount&&(c.phoneNo=u.sendPhone,c.phoneCountryCode=u.sendPhoneAreaCode,c.showPhoneNo=u.showPhoneNo,c.toCftForMigrate=!0),r((function(e){return e({key:"initPwdAuth-start",desc:"初始化密码组件",extend:c})})),s({data:c,context:w,success:function(n){wx.j("YJD"),t.cwx.hideLoading(),n&&n.head&&n.head.code?1e5===n.head.code?(r((function(e){return e({type:"chain",key:"initPwdAuth-success",desc:"风控接入验证码成功",extend:n})})),e({nonce:n.nonce})):(r((function(e){return e({type:"warning",level:"p2",key:"initPwdAuth-code-error",desc:"风控接入验证码code异常",extend:n,reportError:!1})})),t.cwx.hideLoading(),t.cwx.showToast({title:n.head.message||"发送短信失败",icon:"none"}),e({nonce:""})):(r((function(e){return e({type:"warning",level:"p2",key:"initPwdAuth-error",desc:"风控接入验证码初始化出错",extend:n})})),t.cwx.hideLoading(),t.cwx.showToast({title:"请求失败，请重试",icon:"none"}),e({nonce:""}))},fail:function(n){wx.j("hoz"),t.cwx.hideLoading(),r((function(e){return e({type:"warning",level:"p2",key:"initPwdAuth-fail",desc:"风控接入验证码失败",extend:n})})),e({nonce:""})}}).excute()})));case 5:case"end":return e.stop()}}),n)})))).apply(this,arguments)}function y(){return k.apply(this,arguments)}function k(){return(k=n(e().mark((function n(){var o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("Pyu"),o={merchantId:c(),phoneNo:u.sendPhone,nonce:d,sourceToken:u.payToken,phoneCountryCode:u.sendPhoneAreaCode||"",source:p},u.isCftAccount&&(o.toCftForMigrate=!0),t.cwx.showLoading({title:"发送短信",mask:!0}),e.abrupt("return",new Promise((function(e){wx.j("9OE"),r((function(e){return e({key:"callSms-start",desc:"发送短信",extend:o})})),o.phoneCountryCode&&"86"!==o.phoneCountryCode?(f=!0,r((function(e){return e({key:"callSms-start-with-area-code",desc:"发送短信(境外)",extend:o})}))):f=!1,i({data:o,context:w,success:function(n){wx.j("JmD"),t.cwx.hideLoading(),"Success"===n.ResponseStatus.Ack&&1e5===n.head.code?(r((function(e){return e({type:"chain",key:"callSms-success",desc:"获取短信成功",extend:n})})),e({result:"success",message:"",verifyRequestId:n.verifyRequestId})):(r((function(e){return e({key:"callSms-error",type:"warning",level:"p2",desc:"获取短信失败",extend:n})})),t.cwx.showToast({title:n.head.message||"发送短信失败",icon:"none"}),e({result:"fail",message:n.head.message,verifyRequestId:""}))},fail:function(n){wx.j("z89"),t.cwx.hideLoading(),r((function(e){return e({key:"callSms-fail",type:"warning",level:"p2",desc:"获取短信失败",extend:n})})),e({result:"fail",message:n.head.message,verifyRequestId:""})}}).excute()})));case 5:case"end":return e.stop()}}),n)})))).apply(this,arguments)}function m(){return(m=n(e().mark((function n(r){var c,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("ukS"),u=r,e.next=4,x();case 4:if((c=e.sent).nonce){e.next=7;break}return e.abrupt("return");case 7:return d=c.nonce,e.next=10,y();case 10:return o=e.sent,t.cwx.hideLoading(),e.abrupt("return",o);case 13:case"end":return e.stop()}}),n)})))).apply(this,arguments)}function g(){return(g=n(e().mark((function n(o){var s,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=o.codes,wx.j("mhs"),i={requestId:h,source:p,authType:1,merchantId:c(),phoneNo:u.sendPhone,smsCode:s,sourceToken:u.payToken,nonce:d},t.cwx.showLoading({title:"验证中...",mask:!0}),e.abrupt("return",new Promise((function(e,n){if(wx.j("CpF"),u.isCftAccount)try{i.enCodeValue=t.payUtils.rsaEncryptData({verCode:s}),i.toCftForMigrate=!0}catch(e){return r((function(n){return n({key:"checkSms-encryptData-error",desc:"验证短信-加密错误",level:"p1",type:"warning",error:e})})),t.cwx.hideLoading(),t.cwx.showToast({title:"系统异常",icon:"none"}),void n({})}r((function(e){return e({key:"checkSms-start",desc:"验证短信",extend:i})})),a({data:i,context:w,success:function(c){wx.j("gzF"),t.cwx.hideLoading(),c&&c.head&&c.head.code&&(1e5===c.head.code?(r((function(e){wx.j("nAU"),e({type:"chain",key:"checkSms-success",desc:"风控验证码验证成功",extend:c}),f&&e({key:"checkSms-success-with-area-code",desc:"风控验证码验证成功-境外"})})),e({verifyCodeType:"1",riskVerifyToken:c.token,verifyRequestId:h})):(r((function(e){wx.j("TcW"),e({key:"checkSms-error",type:"warning",level:"p2",desc:"风控验证码验证出错",extend:c,reportError:!1}),f&&e({key:"checkSms-error-with-area-code",desc:"风控验证码验证出错-境外"})})),t.cwx.hideLoading(),t.cwx.showToast({title:c.head.message||"网络不给力，请稍候重试",icon:"none"}),n({})))},fail:function(e){wx.j("tU9"),t.cwx.hideLoading(),t.cwx.showToast({title:e&&e.head&&e.head.message||"网络不给力，请稍候重试",icon:"none"}),r((function(n){return n({key:"checkSms-fail",type:"warning",level:"p2",desc:"风控验证码验证出错",extend:e})})),n({})}}).excute()})));case 5:case"end":return e.stop()}}),n)})))).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'pages/paynew/component/release/SmsComp/SmsController.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/paynew/component/release/countdown/countdown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default=Behavior({behaviors:[],properties:{time:{type:Number,value:0,observer:function(t,e){wx.j("UuX"),console.log("observer time:",t,e),t&&(this.setData({endTime:(new Date).getTime()+1e3*t+10,lineEnd:!1}),this.getLatestTime())}},isZeroPadd:{type:Boolean,value:!0},isClearInterval:{type:Boolean,value:!0}},data:{date:"",endTime:"",lineEnd:!1},timer:null,ready:function(){this.getLatestTime()},detached:function(){this.data.isClearInterval&&clearInterval(this.timer)},pageLifetimes:{hide:function(){this.data.isClearInterval&&clearInterval(this.timer)},show:function(){this.data.isClearInterval&&this.getLatestTime()}},methods:{zeroPadding:function(t){return wx.j("DvK"),(t=t.toString())[1]?t:"0"+t},init:function(){wx.j("VB5"),clearInterval(this.timer),this.getLatestTime.call(this)},getLatestTime:function(){var t=this;wx.j("YOO");var e=this.data.endTime-(new Date).getTime();if(i.call(this),clearTimeout(this.timer),e<=0)return this._getTimeValue(0),clearTimeout(this.timer),void this.CountdownEnd();function i(){wx.j("6hl");var t=this._getTimeValue(e);this.setData({date:t})}this.timer=setTimeout((function(){wx.j("36h"),i.call(t),t.getLatestTime()}),1e3)},_getTimeValue:function(t){return wx.j("yQw"),this.formatTime(t/1e3)},formatTime:function(t){var e=this;wx.j("6oU");var i=function(t){return e.zeroPadding(Math.floor(t))},a=i(t%60),n=i(t/60%60),r=i(t/3600);return"".concat(r,":").concat(n,":").concat(a)},CountdownEnd:function(){wx.j("6N4"),this.setData({lineEnd:!0}),this.data.time>0&&this.triggerEvent("lineEnd",{})}}});
},{isPage:false,isComponent:false,currentFile:'pages/paynew/component/release/countdown/countdown.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/paynew/component/release/payMidstage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../@babel/runtime/helpers/interopRequireWildcard").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.Business=void 0,Object.defineProperty(exports,"CPage",{enumerable:!0,get:function(){return t.CPage}}),Object.defineProperty(exports,"HoldPayCtrl",{enumerable:!0,get:function(){return u.default}}),exports.Util=void 0,Object.defineProperty(exports,"_",{enumerable:!0,get:function(){return t._}}),Object.defineProperty(exports,"__global",{enumerable:!0,get:function(){return t.__global}}),Object.defineProperty(exports,"cwx",{enumerable:!0,get:function(){return t.cwx}}),Object.defineProperty(exports,"holdPayStore",{enumerable:!0,get:function(){return d.holdPayStore}}),Object.defineProperty(exports,"mainBusiness",{enumerable:!0,get:function(){return o.default}}),Object.defineProperty(exports,"openPaying",{enumerable:!0,get:function(){return o.openPaying}}),exports.payUtils=exports.payLib=void 0,Object.defineProperty(exports,"paymentStore",{enumerable:!0,get:function(){return l.default}}),Object.defineProperty(exports,"prePayStore",{enumerable:!0,get:function(){return d.prePayStore}}),exports.utilWallet=void 0;var t=require("../../../../cwx/cwx.js"),n=r(require("../../../thirdPlugin/payRelease/common/util.js"));exports.Util=n;var i=r(require("../../../thirdPlugin/payRelease/common/combus"));exports.Business=i;var o=r(require("../../../thirdPlugin/payRelease/controllers/index.js")),u=e(require("../../../thirdPlugin/payRelease/holdpay/ctrl.js")),l=e(require("../../../thirdPlugin/payRelease/models/stores.js")),a=r(require("../../../thirdPlugin/payRelease/libs/index"));exports.payLib=a;var s=r(require("../../../thirdPlugin/payRelease/components/utilWallet.js"));exports.utilWallet=s;var p=r(require("../../../thirdPlugin/payRelease/components/payUtils.js"));exports.payUtils=p;var d=require("../../../thirdPlugin/payRelease/components/payStore.js");
},{isPage:false,isComponent:false,currentFile:'pages/paynew/component/release/payMidstage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/paynew/component/stable/SmsComp/SmsController.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkSms=function(e){return g.apply(this,arguments)},exports.sendSms=function(e){return m.apply(this,arguments)};var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../payMidstage"),r=t.Business.sendUbtWrap,c=t.Business.getMerchantId,o=t.Util.CreateGuid,s=t.payLib.initPwdAuth,a=t.payLib.pwdAuthSendSms,i=t.payLib.pwdAuth,u={},d="",h="",p="ctrip_pay_mini_pwdcheck_wx",w={cwx:t.cwx,env:t.__global.env,subEnv:"fat18",nonPci:!0},f=!1;function x(){return l.apply(this,arguments)}function l(){return(l=n(e().mark((function n(){var c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("l7l"),h=o(),c={requestId:h,sourceToken:u.payToken,authType:1,source:p},t.cwx.showLoading({title:"发送短信",mask:!0}),e.abrupt("return",new Promise((function(e){wx.j("gvA"),u.isCftAccount&&(c.phoneNo=u.sendPhone,c.phoneCountryCode=u.sendPhoneAreaCode,c.showPhoneNo=u.showPhoneNo,c.toCftForMigrate=!0),r((function(e){return e({key:"initPwdAuth-start",desc:"初始化密码组件",extend:c})})),s({data:c,context:w,success:function(n){wx.j("g5a"),t.cwx.hideLoading(),n&&n.head&&n.head.code?1e5===n.head.code?(r((function(e){return e({type:"chain",key:"initPwdAuth-success",desc:"风控接入验证码成功",extend:n})})),e({nonce:n.nonce})):(r((function(e){return e({type:"warning",level:"p2",key:"initPwdAuth-code-error",desc:"风控接入验证码code异常",extend:n,reportError:!1})})),t.cwx.hideLoading(),t.cwx.showToast({title:n.head.message||"发送短信失败",icon:"none"}),e({nonce:""})):(r((function(e){return e({type:"warning",level:"p2",key:"initPwdAuth-error",desc:"风控接入验证码初始化出错",extend:n})})),t.cwx.hideLoading(),t.cwx.showToast({title:"请求失败，请重试",icon:"none"}),e({nonce:""}))},fail:function(n){wx.j("8F9"),t.cwx.hideLoading(),r((function(e){return e({type:"warning",level:"p2",key:"initPwdAuth-fail",desc:"风控接入验证码失败",extend:n})})),e({nonce:""})}}).excute()})));case 5:case"end":return e.stop()}}),n)})))).apply(this,arguments)}function y(){return k.apply(this,arguments)}function k(){return(k=n(e().mark((function n(){var o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("ufV"),o={merchantId:c(),phoneNo:u.sendPhone,nonce:d,sourceToken:u.payToken,phoneCountryCode:u.sendPhoneAreaCode||"",source:p},u.isCftAccount&&(o.toCftForMigrate=!0),t.cwx.showLoading({title:"发送短信",mask:!0}),e.abrupt("return",new Promise((function(e){wx.j("sSK"),r((function(e){return e({key:"callSms-start",desc:"发送短信",extend:o})})),o.phoneCountryCode&&"86"!==o.phoneCountryCode?(f=!0,r((function(e){return e({key:"callSms-start-with-area-code",desc:"发送短信(境外)",extend:o})}))):f=!1,a({data:o,context:w,success:function(n){wx.j("eby"),t.cwx.hideLoading(),"Success"===n.ResponseStatus.Ack&&1e5===n.head.code?(r((function(e){return e({type:"chain",key:"callSms-success",desc:"获取短信成功",extend:n})})),e({result:"success",message:"",verifyRequestId:n.verifyRequestId})):(r((function(e){return e({key:"callSms-error",type:"warning",level:"p2",desc:"获取短信失败",extend:n})})),t.cwx.showToast({title:n.head.message||"发送短信失败",icon:"none"}),e({result:"fail",message:n.head.message,verifyRequestId:""}))},fail:function(n){wx.j("O7c"),t.cwx.hideLoading(),r((function(e){return e({key:"callSms-fail",type:"warning",level:"p2",desc:"获取短信失败",extend:n})})),e({result:"fail",message:n.head.message,verifyRequestId:""})}}).excute()})));case 5:case"end":return e.stop()}}),n)})))).apply(this,arguments)}function m(){return(m=n(e().mark((function n(r){var c,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("Ly0"),u=r,e.next=4,x();case 4:if((c=e.sent).nonce){e.next=7;break}return e.abrupt("return");case 7:return d=c.nonce,e.next=10,y();case 10:return o=e.sent,t.cwx.hideLoading(),e.abrupt("return",o);case 13:case"end":return e.stop()}}),n)})))).apply(this,arguments)}function g(){return(g=n(e().mark((function n(o){var s,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=o.codes,wx.j("Gwa"),a={requestId:h,source:p,authType:1,merchantId:c(),phoneNo:u.sendPhone,smsCode:s,sourceToken:u.payToken,nonce:d},t.cwx.showLoading({title:"验证中...",mask:!0}),e.abrupt("return",new Promise((function(e,n){if(wx.j("u7q"),u.isCftAccount)try{a.enCodeValue=t.payUtils.rsaEncryptData({verCode:s}),a.toCftForMigrate=!0}catch(e){return r((function(n){return n({key:"checkSms-encryptData-error",desc:"验证短信-加密错误",level:"p1",type:"warning",error:e})})),t.cwx.hideLoading(),t.cwx.showToast({title:"系统异常",icon:"none"}),void n({})}r((function(e){return e({key:"checkSms-start",desc:"验证短信",extend:a})})),i({data:a,context:w,success:function(c){wx.j("KrB"),t.cwx.hideLoading(),c&&c.head&&c.head.code&&(1e5===c.head.code?(r((function(e){wx.j("Mrv"),e({type:"chain",key:"checkSms-success",desc:"风控验证码验证成功",extend:c}),f&&e({key:"checkSms-success-with-area-code",desc:"风控验证码验证成功-境外"})})),e({verifyCodeType:"1",riskVerifyToken:c.token,verifyRequestId:h})):(r((function(e){wx.j("RMF"),e({key:"checkSms-error",type:"warning",level:"p2",desc:"风控验证码验证出错",extend:c,reportError:!1}),f&&e({key:"checkSms-error-with-area-code",desc:"风控验证码验证出错-境外"})})),t.cwx.hideLoading(),t.cwx.showToast({title:c.head.message||"网络不给力，请稍候重试",icon:"none"}),n({})))},fail:function(e){wx.j("qEp"),t.cwx.hideLoading(),t.cwx.showToast({title:e&&e.head&&e.head.message||"网络不给力，请稍候重试",icon:"none"}),r((function(n){return n({key:"checkSms-fail",type:"warning",level:"p2",desc:"风控验证码验证出错",extend:e})})),n({})}}).excute()})));case 5:case"end":return e.stop()}}),n)})))).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'pages/paynew/component/stable/SmsComp/SmsController.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/paynew/component/stable/countdown/countdown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default=Behavior({behaviors:[],properties:{time:{type:Number,value:0,observer:function(e,t){wx.j("Otu"),console.log("observer time:",e,t),e&&(this.setData({endTime:(new Date).getTime()+1e3*e+10,lineEnd:!1}),this.getLatestTime())}},isZeroPadd:{type:Boolean,value:!0},isClearInterval:{type:Boolean,value:!0}},data:{date:"",endTime:"",lineEnd:!1},timer:null,ready:function(){this.getLatestTime()},detached:function(){this.data.isClearInterval&&clearInterval(this.timer)},pageLifetimes:{hide:function(){this.data.isClearInterval&&clearInterval(this.timer)},show:function(){this.data.isClearInterval&&this.getLatestTime()}},methods:{zeroPadding:function(e){return wx.j("XDB"),(e=e.toString())[1]?e:"0"+e},init:function(){wx.j("mIB"),clearInterval(this.timer),this.getLatestTime.call(this)},getLatestTime:function(){var e=this;wx.j("giK");var t=this.data.endTime-(new Date).getTime();if(i.call(this),clearTimeout(this.timer),t<=0)return this._getTimeValue(0),clearTimeout(this.timer),void this.CountdownEnd();function i(){wx.j("uce");var e=this._getTimeValue(t);this.setData({date:e})}this.timer=setTimeout((function(){wx.j("65J"),i.call(e),e.getLatestTime()}),1e3)},_getTimeValue:function(e){return wx.j("HSe"),this.formatTime(e/1e3)},formatTime:function(e){var t=this;wx.j("G0s");var i=function(e){return t.zeroPadding(Math.floor(e))},a=i(e%60),n=i(e/60%60),r=i(e/3600);return"".concat(r,":").concat(n,":").concat(a)},CountdownEnd:function(){wx.j("K0G"),this.setData({lineEnd:!0}),this.data.time>0&&this.triggerEvent("lineEnd",{})}}});
},{isPage:false,isComponent:false,currentFile:'pages/paynew/component/stable/countdown/countdown.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/paynew/component/stable/payMidstage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../@babel/runtime/helpers/interopRequireWildcard").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.Business=void 0,Object.defineProperty(exports,"CPage",{enumerable:!0,get:function(){return t.CPage}}),Object.defineProperty(exports,"HoldPayCtrl",{enumerable:!0,get:function(){return l.default}}),Object.defineProperty(exports,"HoldUi",{enumerable:!0,get:function(){return u.default}}),exports.Util=void 0,Object.defineProperty(exports,"_",{enumerable:!0,get:function(){return t._}}),Object.defineProperty(exports,"__global",{enumerable:!0,get:function(){return t.__global}}),Object.defineProperty(exports,"cwx",{enumerable:!0,get:function(){return t.cwx}}),Object.defineProperty(exports,"holdPayStore",{enumerable:!0,get:function(){return b.holdPayStore}}),Object.defineProperty(exports,"mainBusiness",{enumerable:!0,get:function(){return o.default}}),Object.defineProperty(exports,"openPaying",{enumerable:!0,get:function(){return o.openPaying}}),exports.payUtils=exports.payLib=void 0,Object.defineProperty(exports,"paymentStore",{enumerable:!0,get:function(){return a.default}}),Object.defineProperty(exports,"prePayStore",{enumerable:!0,get:function(){return b.prePayStore}}),exports.utilWallet=void 0;var t=require("../../../../cwx/cwx.js"),n=r(require("../../../thirdPlugin/payStable/common/util.js"));exports.Util=n;var i=r(require("../../../thirdPlugin/payStable/common/combus"));exports.Business=i;var o=r(require("../../../thirdPlugin/payStable/controllers/index.js")),u=e(require("../../../thirdPlugin/payStable/components/holdui.js")),l=e(require("../../../thirdPlugin/payStable/holdpay/ctrl.js")),a=e(require("../../../thirdPlugin/payStable/models/stores.js")),p=r(require("../../../thirdPlugin/payStable/libs/index"));exports.payLib=p;var s=r(require("../../../thirdPlugin/payStable/components/utilWallet.js"));exports.utilWallet=s;var d=r(require("../../../thirdPlugin/payStable/components/payUtils.js"));exports.payUtils=d;var b=require("../../../thirdPlugin/payStable/components/payStore.js");
},{isPage:false,isComponent:false,currentFile:'pages/paynew/component/stable/payMidstage.js'});$gwx38_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_0 || [];
function gz$gwx38_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onInputDone'])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_1
}
function gz$gwx38_XC_0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_2)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_2
__WXML_GLOBAL__.ops_cached.$gwx38_XC_0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_0_2);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_2
}
function gz$gwx38_XC_0_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_3)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_3
__WXML_GLOBAL__.ops_cached.$gwx38_XC_0_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onInputDone'])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_0_3);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_3
}
function gz$gwx38_XC_0_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_4)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_4
__WXML_GLOBAL__.ops_cached.$gwx38_XC_0_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_0_4);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_0_4
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_0=true;
var x=['./pages/paynew/component/release/SmsComp/SmsComp.wxml','./pages/paynew/component/release/SmsComp/code-input/index.wxml','./pages/paynew/component/stable/SmsComp/SmsComp.wxml','./pages/paynew/component/stable/SmsComp/code-input/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_0_1()
var oB=_n('code-input')
_rz(z,oB,'bind:inputdone',0,e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx38_XC_0_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx38_XC_0_3()
var fE=_n('code-input')
_rz(z,fE,'bind:inputdone',0,e,s,gg)
_(r,fE)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx38_XC_0_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/release/SmsComp/SmsComp.wxml'] = [$gwx38_XC_0, './pages/paynew/component/release/SmsComp/SmsComp.wxml'];else __wxAppCode__['pages/paynew/component/release/SmsComp/SmsComp.wxml'] = $gwx38_XC_0( './pages/paynew/component/release/SmsComp/SmsComp.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/release/SmsComp/code-input/index.wxml'] = [$gwx38_XC_0, './pages/paynew/component/release/SmsComp/code-input/index.wxml'];else __wxAppCode__['pages/paynew/component/release/SmsComp/code-input/index.wxml'] = $gwx38_XC_0( './pages/paynew/component/release/SmsComp/code-input/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/stable/SmsComp/SmsComp.wxml'] = [$gwx38_XC_0, './pages/paynew/component/stable/SmsComp/SmsComp.wxml'];else __wxAppCode__['pages/paynew/component/stable/SmsComp/SmsComp.wxml'] = $gwx38_XC_0( './pages/paynew/component/stable/SmsComp/SmsComp.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/stable/SmsComp/code-input/index.wxml'] = [$gwx38_XC_0, './pages/paynew/component/stable/SmsComp/code-input/index.wxml'];else __wxAppCode__['pages/paynew/component/stable/SmsComp/code-input/index.wxml'] = $gwx38_XC_0( './pages/paynew/component/stable/SmsComp/code-input/index.wxml' );
	;__wxRoute = "pages/paynew/component/release/SmsComp/SmsComp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/release/SmsComp/SmsComp.js";define("pages/paynew/component/release/SmsComp/SmsComp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("./SmsController"),o=require("../payMidstage"),s=o.Business.sendUbt,r=o.Business.sendUbtWrap,a=(0,o.paymentStore.PayParamsStore)(),i=!1;Component({properties:{showPhoneNo:"",payToken:"",sendPhone:"",sendPhoneAreaCode:"",isCftAccount:!1},data:{codeValue:"",countDown:0,sendPhoneAreaCodeText:""},lifetimes:{created:function(){},attached:function(){var e=this;r((function(t){wx.j("xck"),t({type:"chain",key:"sms-component-onLoad",desc:"短信组件-加载",isPageHook:!0,extend:e.properties}),e.properties.payToken&&e.properties.sendPhone&&e.properties.showPhoneNo||t({type:"warning",key:"param-check-error",level:"p2",desc:"sms-component-param-error",extend:e.properties})})),i=!1;var t=a.getAttr("smsCountDownDate"),n=(new Date).getTime();t&&n-t<6e4?this.startCountDown(60-((n-t)/1e3).toFixed(0)):(a.setAttr("smsCountDownDate",""),this.getSms()),this.setData({sendPhoneAreaCodeText:this.properties.sendPhoneAreaCode&&"86"!==this.properties.sendPhoneAreaCode?"+".concat(this.properties.sendPhoneAreaCode," "):""})},detached:function(){var e=this;this.dealCountNumber(),r((function(t){return t({type:"chain",key:"sms-component-unLoad",desc:"短信组件-卸载",isPageHook:!0,extend:e.properties})}))}},methods:{dealCountNumber:function(){wx.j("6qc"),this.data.countDown>0?a.setAttr("smsCountDownDate",(new Date).getTime()-1e3*(60-this.data.countDown)):a.setAttr("smsCountDownDate","")},onInputDone:function(e){wx.j("vqx"),this.setData({codeValue:e.detail.value})},onClose:function(){wx.j("BH2"),r((function(e){return e({isClick:!0,key:"sms-close",desc:"短信组件-关闭浮层"})})),i=!1,this.triggerEvent("smsclose")},onSubmit:function(){var o=this;return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.j("cdq"),r((function(e){return e({isClick:!0,key:"sms-submit",desc:"短信组件-提交短信验证",extend:{codes:o.data.codeValue}})})),!(o.data.codeValue.length<6)){e.next=4;break}return e.abrupt("return");case 4:if(!i){e.next=9;break}return s({a:"c_pay_sms_submit",type:"warning",dd:"重复点击提交"}),e.abrupt("return");case 9:i=!0,setTimeout((function(){wx.j("3ZH"),i=!1}),5e3);case 11:return e.next=13,(0,n.checkSms)({codes:o.data.codeValue});case 13:a=e.sent,r((function(e){return e({key:"sms-check-success",desc:"短信组件-短信验证成功",extend:a})})),o.triggerEvent("submitpay",a);case 16:case"end":return e.stop()}}),t)})))()},getSms:function(){var o=this;return t(e().mark((function t(){var s,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("vdt"),s={payToken:o.properties.payToken,sendPhone:o.properties.sendPhone},o.properties.sendPhoneAreaCode&&(s.sendPhoneAreaCode=o.properties.sendPhoneAreaCode),o.properties.isCftAccount&&(s.isCftAccount=o.properties.isCftAccount,s.showPhoneNo=o.properties.showPhoneNo),o.properties.isCftAccount&&!o.properties.showPhoneNo&&r((function(e){return e({type:"warning",key:"param-check-error",desc:"程付通账户参数校验错误，没有 showPhoneNo",reportError:!1,level:"p2",extend:s})})),r((function(e){return e({key:"sms-send-code",desc:"短信组件-发送短信验证码",extend:s})})),e.next=8,(0,n.sendSms)(s);case 8:(a=e.sent)&&"success"==a.result&&o.startCountDown();case 10:case"end":return e.stop()}}),t)})))()},startCountDown:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:60;wx.j("oXQ"),this.setData({countDown:t});var n=setInterval((function(){wx.j("iwI");var t=e.data.countDown;t--,e.setData({countDown:t}),t<=0&&clearInterval(n)}),1e3)},onResend:function(){wx.j("aOU"),r((function(e){return e({isClick:!0,key:"sms-resend-code",desc:"短信组件-点击重新发送"})})),this.getSms()}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/release/SmsComp/SmsComp.js'});require("pages/paynew/component/release/SmsComp/SmsComp.js");;__wxRoute = "pages/paynew/component/release/SmsComp/code-input/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/release/SmsComp/code-input/index.js";define("pages/paynew/component/release/SmsComp/code-input/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../payMidstage").Business.sendUbt;Component({properties:{},data:{codeValue:"",inputItems:new Array(6).fill(""),focus:!0},methods:{onInput:function(t){wx.j("InG");var e=t.detail.value;this.setData({codeValue:e,inputItems:e.padEnd(6).split("")}),this.triggerEvent("inputdone",{value:e})},onBoxTap:function(){wx.j("Gtd"),t({a:"c_pay_sms_input_tap",type:"click",dd:"短信输入框点击"}),this.setData({focus:!0})},onBlur:function(){wx.j("ZKo"),this.setData({focus:!1})}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/release/SmsComp/code-input/index.js'});require("pages/paynew/component/release/SmsComp/code-input/index.js");;__wxRoute = "pages/paynew/component/stable/SmsComp/SmsComp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/stable/SmsComp/SmsComp.js";define("pages/paynew/component/stable/SmsComp/SmsComp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("./SmsController"),s=require("../payMidstage"),o=s.Business.sendUbt,r=s.Business.sendUbtWrap,a=(0,s.paymentStore.PayParamsStore)(),i=!1;Component({properties:{showPhoneNo:"",payToken:"",sendPhone:"",sendPhoneAreaCode:"",isCftAccount:!1},data:{codeValue:"",countDown:0,sendPhoneAreaCodeText:""},lifetimes:{created:function(){},attached:function(){var e=this;r((function(t){wx.j("Dg1"),t({type:"chain",key:"sms-component-onLoad",desc:"短信组件-加载",isPageHook:!0,extend:e.properties}),e.properties.payToken&&e.properties.sendPhone&&e.properties.showPhoneNo||t({type:"warning",key:"param-check-error",level:"p2",desc:"sms-component-param-error",extend:e.properties})})),i=!1;var t=a.getAttr("smsCountDownDate"),n=(new Date).getTime();t&&n-t<6e4?this.startCountDown(60-((n-t)/1e3).toFixed(0)):(a.setAttr("smsCountDownDate",""),this.getSms()),this.setData({sendPhoneAreaCodeText:this.properties.sendPhoneAreaCode&&"86"!==this.properties.sendPhoneAreaCode?"+".concat(this.properties.sendPhoneAreaCode," "):""})},detached:function(){var e=this;this.dealCountNumber(),r((function(t){return t({type:"chain",key:"sms-component-unLoad",desc:"短信组件-卸载",isPageHook:!0,extend:e.properties})}))}},methods:{dealCountNumber:function(){wx.j("5su"),this.data.countDown>0?a.setAttr("smsCountDownDate",(new Date).getTime()-1e3*(60-this.data.countDown)):a.setAttr("smsCountDownDate","")},onInputDone:function(e){wx.j("Bge"),this.setData({codeValue:e.detail.value})},onClose:function(){wx.j("6Bg"),r((function(e){return e({isClick:!0,key:"sms-close",desc:"短信组件-关闭浮层"})})),i=!1,this.triggerEvent("smsclose")},onSubmit:function(){var s=this;return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.j("8rR"),r((function(e){return e({isClick:!0,key:"sms-submit",desc:"短信组件-提交短信验证",extend:{codes:s.data.codeValue}})})),!(s.data.codeValue.length<6)){e.next=4;break}return e.abrupt("return");case 4:if(!i){e.next=9;break}return o({a:"c_pay_sms_submit",type:"warning",dd:"重复点击提交"}),e.abrupt("return");case 9:i=!0,setTimeout((function(){wx.j("wWN"),i=!1}),5e3);case 11:return e.next=13,(0,n.checkSms)({codes:s.data.codeValue});case 13:a=e.sent,r((function(e){return e({key:"sms-check-success",desc:"短信组件-短信验证成功",extend:a})})),s.triggerEvent("submitpay",a);case 16:case"end":return e.stop()}}),t)})))()},getSms:function(){var s=this;return t(e().mark((function t(){var o,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("yzo"),o={payToken:s.properties.payToken,sendPhone:s.properties.sendPhone},s.properties.sendPhoneAreaCode&&(o.sendPhoneAreaCode=s.properties.sendPhoneAreaCode),s.properties.isCftAccount&&(o.isCftAccount=s.properties.isCftAccount,o.showPhoneNo=s.properties.showPhoneNo),s.properties.isCftAccount&&!s.properties.showPhoneNo&&r((function(e){return e({type:"warning",key:"param-check-error",desc:"程付通账户参数校验错误，没有 showPhoneNo",reportError:!1,level:"p2",extend:o})})),r((function(e){return e({key:"sms-send-code",desc:"短信组件-发送短信验证码",extend:o})})),e.next=8,(0,n.sendSms)(o);case 8:(a=e.sent)&&"success"==a.result&&s.startCountDown();case 10:case"end":return e.stop()}}),t)})))()},startCountDown:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:60;wx.j("Cwr"),this.setData({countDown:t});var n=setInterval((function(){wx.j("YJk");var t=e.data.countDown;t--,e.setData({countDown:t}),t<=0&&clearInterval(n)}),1e3)},onResend:function(){wx.j("SRU"),r((function(e){return e({isClick:!0,key:"sms-resend-code",desc:"短信组件-点击重新发送"})})),this.getSms()}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/stable/SmsComp/SmsComp.js'});require("pages/paynew/component/stable/SmsComp/SmsComp.js");;__wxRoute = "pages/paynew/component/stable/SmsComp/code-input/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/stable/SmsComp/code-input/index.js";define("pages/paynew/component/stable/SmsComp/code-input/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../payMidstage").Business.sendUbt;Component({properties:{},data:{codeValue:"",inputItems:new Array(6).fill(""),focus:!0},methods:{onInput:function(t){wx.j("f1Y");var e=t.detail.value;this.setData({codeValue:e,inputItems:e.padEnd(6).split("")}),this.triggerEvent("inputdone",{value:e})},onBoxTap:function(){wx.j("Ovo"),t({a:"c_pay_sms_input_tap",type:"click",dd:"短信输入框点击"}),this.setData({focus:!0})},onBlur:function(){wx.j("GIy"),this.setData({focus:!1})}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/stable/SmsComp/code-input/index.js'});require("pages/paynew/component/stable/SmsComp/code-input/index.js");$gwx38_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_1 || [];
function gz$gwx38_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'time']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_1
}
function gz$gwx38_XC_1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_2)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_2
__WXML_GLOBAL__.ops_cached.$gwx38_XC_1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
Z([[7],[3,'isCreditDeductionEffective']])
Z([3,'onCountEnd'])
Z([[7],[3,'expireTime']])
Z([[7],[3,'showSms']])
Z([3,'onSmsClose'])
Z([3,'onSmsSubmitPay'])
Z([[7],[3,'isCftAccount']])
Z([[7],[3,'payToken']])
Z([[7],[3,'sendPhone']])
Z([[7],[3,'sendPhoneAreaCode']])
Z([[7],[3,'showPhoneNo']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_1_2);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_2
}
function gz$gwx38_XC_1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_3)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_3
__WXML_GLOBAL__.ops_cached.$gwx38_XC_1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'time']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_1_3);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_3
}
function gz$gwx38_XC_1_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_4)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_4
__WXML_GLOBAL__.ops_cached.$gwx38_XC_1_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
Z([[7],[3,'isCreditDeductionEffective']])
Z([3,'onCountEnd'])
Z([[7],[3,'expireTime']])
Z([[7],[3,'showSms']])
Z([3,'onSmsClose'])
Z([3,'onSmsSubmitPay'])
Z([[7],[3,'isCftAccount']])
Z([[7],[3,'payToken']])
Z([[7],[3,'sendPhone']])
Z([[7],[3,'sendPhoneAreaCode']])
Z([[7],[3,'showPhoneNo']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_1_4);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_4
}
function gz$gwx38_XC_1_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_5)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_5
__WXML_GLOBAL__.ops_cached.$gwx38_XC_1_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'currentVersion']],[1,'ab_stable']])
Z([[7],[3,'options']])
Z([[2,'==='],[[7],[3,'currentVersion']],[1,'ab_release']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_1_5);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_1_5
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_1=true;
var x=['./pages/paynew/component/release/countdown/index.wxml','./pages/paynew/component/release/holdpay/index.wxml','./pages/paynew/component/stable/countdown/index.wxml','./pages/paynew/component/stable/holdpay/index.wxml','./pages/paynew/holdpay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_1_1()
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx38_XC_1_2()
var aL=_mz(z,'nav-bar',['bindback',0,'navbarData',1],[],e,s,gg)
_(r,aL)
var oJ=_v()
_(r,oJ)
if(_oz(z,2,e,s,gg)){oJ.wxVkey=1
}
var tM=_mz(z,'count-down',['bind:lineEnd',3,'time',1],[],e,s,gg)
_(r,tM)
var lK=_v()
_(r,lK)
if(_oz(z,5,e,s,gg)){lK.wxVkey=1
var eN=_mz(z,'sms-comp',['bind:smsclose',6,'bind:submitpay',1,'isCftAccount',2,'payToken',3,'sendPhone',4,'sendPhoneAreaCode',5,'showPhoneNo',6],[],e,s,gg)
_(lK,eN)
}
oJ.wxXCkey=1
lK.wxXCkey=1
lK.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx38_XC_1_3()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx38_XC_1_4()
var cT=_mz(z,'nav-bar',['bindback',0,'navbarData',1],[],e,s,gg)
_(r,cT)
var oR=_v()
_(r,oR)
if(_oz(z,2,e,s,gg)){oR.wxVkey=1
}
var hU=_mz(z,'count-down',['bind:lineEnd',3,'time',1],[],e,s,gg)
_(r,hU)
var fS=_v()
_(r,fS)
if(_oz(z,5,e,s,gg)){fS.wxVkey=1
var oV=_mz(z,'sms-comp',['bind:smsclose',6,'bind:submitpay',1,'isCftAccount',2,'payToken',3,'sendPhone',4,'sendPhoneAreaCode',5,'showPhoneNo',6],[],e,s,gg)
_(fS,oV)
}
oR.wxXCkey=1
fS.wxXCkey=1
fS.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx38_XC_1_5()
var oX=_v()
_(r,oX)
if(_oz(z,0,e,s,gg)){oX.wxVkey=1
var lY=_n('stable-holdpay')
_rz(z,lY,'options',1,e,s,gg)
_(oX,lY)
}
else if(_oz(z,2,e,s,gg)){oX.wxVkey=2
var aZ=_n('release-holdpay')
_rz(z,aZ,'options',3,e,s,gg)
_(oX,aZ)
}
else{oX.wxVkey=3
}
oX.wxXCkey=1
oX.wxXCkey=3
oX.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/release/countdown/index.wxml'] = [$gwx38_XC_1, './pages/paynew/component/release/countdown/index.wxml'];else __wxAppCode__['pages/paynew/component/release/countdown/index.wxml'] = $gwx38_XC_1( './pages/paynew/component/release/countdown/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/release/holdpay/index.wxml'] = [$gwx38_XC_1, './pages/paynew/component/release/holdpay/index.wxml'];else __wxAppCode__['pages/paynew/component/release/holdpay/index.wxml'] = $gwx38_XC_1( './pages/paynew/component/release/holdpay/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/stable/countdown/index.wxml'] = [$gwx38_XC_1, './pages/paynew/component/stable/countdown/index.wxml'];else __wxAppCode__['pages/paynew/component/stable/countdown/index.wxml'] = $gwx38_XC_1( './pages/paynew/component/stable/countdown/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/stable/holdpay/index.wxml'] = [$gwx38_XC_1, './pages/paynew/component/stable/holdpay/index.wxml'];else __wxAppCode__['pages/paynew/component/stable/holdpay/index.wxml'] = $gwx38_XC_1( './pages/paynew/component/stable/holdpay/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/holdpay/index.wxml'] = [$gwx38_XC_1, './pages/paynew/holdpay/index.wxml'];else __wxAppCode__['pages/paynew/holdpay/index.wxml'] = $gwx38_XC_1( './pages/paynew/holdpay/index.wxml' );
	;__wxRoute = "pages/paynew/component/release/countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/release/countdown/index.js";define("pages/paynew/component/release/countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("./countdown"));Component({externalClasses:["l-class","l-class-time"],behaviors:[e.default],properties:{typeTag:{type:Boolean,value:!0},prefix:{type:String,value:"剩余时间："},doneText:{type:String,value:"授权超时，请重新下单"}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/release/countdown/index.js'});require("pages/paynew/component/release/countdown/index.js");;__wxRoute = "pages/paynew/component/release/holdpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/release/holdpay/index.js";define("pages/paynew/component/release/holdpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../payMidstage"),t=e.paymentStore.PayResultOrderStore(),n=e.paymentStore.HoldResultOrderStore(),o=e.paymentStore.HoldTokenStore(),i=null,a=e.paymentStore.WxscoreStore(),r=!1,s=!1,c={};Component({properties:{options:{}},data:{payTitle:"",nopayment:!1,descTxt:"微信支付授权扣款",payTxt:"去开通",loading:!0,amt:!1,isWXHF:!1,fromed:!1,hasHold:!1,directed:!1,navigatorData:{appId:"wxbd687630cd02ce1d",pathUrl:"pages/index/index"},thirdPayRes:null,extData:{},expireTime:0,navbarData:{title:"微信授权",customBack:!0,showBack:!0},quickPayAgreementTitle:"订单扣款协议",isCreditDeductionEffective:!1,isCftAccount:!1,showSms:!1,showPhoneNo:"",sendPhone:"",sendPhoneAreaCode:"",payToken:""},lifetimes:{created:function(){this.onBack=this.onBack.bind(this),this.onCountEnd=this.onCountEnd.bind(this),this.onLoad=this.onLoad.bind(this),this.initData=this.initData.bind(this),this.handlePay=this.handlePay.bind(this),this.onUnload=this.onUnload.bind(this),this.onSmsClose=this.onSmsClose.bind(this),this.onSmsSubmitPay=this.onSmsSubmitPay.bind(this),this.setPageStatus=this.setPageStatus.bind(this),this.routineCtrl=this.routineCtrl.bind(this),this.onShow=this.onShow.bind(this),this.getBackParams=this.getBackParams.bind(this),this.redirectUrl=this.redirectUrl.bind(this),this.showamt=this.showamt.bind(this),this.initObserver=this.initObserver.bind(this),this.removeObserver=this.removeObserver.bind(this),this.navigatorState=0,this.isWxScoreConfirmChannel=!1},attached:function(){this.initObserver(),this.onLoad(this.properties.options)},detached:function(){this.removeObserver(),this.onUnload()}},methods:{onBack:function(){wx.j("pcA"),e.Business.sendUbt({type:"click",clickName:"postPayBack",actionType:"holdpay_back_click",c:30012,d:"点击左上角回退"}),e.HoldPayCtrl.eBack({rc:2,delay:0,title:"用户取消"})},onCountEnd:function(){wx.j("V0w"),wx.showModal({title:"超过授权时限，请重新下单",showCancel:!1,success:function(){wx.j("RmU"),e.HoldPayCtrl.eBack({rc:5,delay:0,title:"授权超时"})}})},onLoad:function(t){var n=this;if(i=n,e.Business.sendUbtWrap((function(e){return e({type:"chain",key:"holdpay_onload",desc:"后付页加载",isPageHook:!0,extend:{options:t}})})),t.tradeNo){var o={tradeNo:t.tradeNo,sBackUrl:t.sBackUrl&&decodeURIComponent(t.sBackUrl),eBackUrl:t.eBackUrl&&decodeURIComponent(t.eBackUrl)};e.HoldPayCtrl.initH5(o,(function(){return n.initData({scene:"h5Init"})}))}else t.suc303?(console.log("suc303 api调用跳转过来",t),this.setData({loading:!1}),"true"==t.isConfirm&&(console.log("suc303 需确认"),this.isWxScoreConfirmChannel=!0),n.initData({scene:"sdkToPage"})):n.routineCtrl()},initObserver:function(){wx.j("6CF");try{var t=this;Object.keys(c).length&&e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"observer-not-clear",desc:"后付页面上次监听事件未移除",extend:{keys:Object.keys(c),observerRemoveFunMap:c},reportError:!1})})),t.removeObserver(),c["weixin-pay-holdpay-show"]=e.payUtils.addObserver("weixin-pay-holdpay-show",(function(){wx.j("zyj"),e.Business.sendUbtWrap((function(e){return e({key:"holdpay_onshow_event",desc:"后付页面 onshow 事件触发"})})),t.onShow.call(t)})),c["weixin-pay-holdpay-refresh"]=e.payUtils.addObserver("weixin-pay-holdpay-refresh",(function(n){wx.j("Pxk"),e.Business.sendUbtWrap((function(e){return e({key:"holdpay_refresh_event",desc:"".concat("weixin-pay-holdpay-refresh","事件触发"),extend:{value:n}})})),n&&"POINT_NOT_ENOUGH"===n.scene&&t.initData.call(t,{scene:"pointNotEnough"})}))}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"holdpay-initObserver-error",error:t})}))}},removeObserver:function(){wx.j("zl4");try{e.Business.sendUbtWrap((function(e){return e({key:"holdpay_start_remove_event",desc:"后付页面开始移除事件",extend:{keys:Object.keys(c),observerRemoveFunMap:c}})})),Object.keys(c).forEach((function(e){wx.j("zQg"),c[e]&&c[e]()})),c={}}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"holdpay-removeObserver-error",error:t})}))}},initData:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("xDo");var i=this,r=a.get(),s=n.get()||{},c=o.get()||{},d=e.holdPayStore.getData("orderDetail"),l=t&&t.scene||"",u=l&&"pointNotEnough"===l;if(e.Business.sendUbt({actionType:"holdpay_initData",a:"holdpay-initData",c:30013,d:"orderDetail为: "+JSON.stringify(c)}),console.log("---------orderDetail start----------------"),console.log(c),console.log(s),console.log("---------orderDetail end------------------"),e._.isObject(r)){if(r.frontData&&r.frontData&&r.frontData.quickPayAgreementTitle&&i.setData({quickPayAgreementTitle:r.frontData.quickPayAgreementTitle}),r.nopayment)return void i.setData({nopayment:r.nopayment});var h=r.wxScoreChannel,p=r.isWxScoreConfirmChannel;i.isWxScoreConfirmChannel=p,p?i.setData({directed:!1,payTitle:c.orderTitle||"",descTxt:s.name,descSubTxt:s.caption,payTxt:"使用 微信支付分 授权",loading:!1}):h?(e.Business.sendUbt({actionType:"holdpay_initData_wxScoreChannel",a:"holdpay-initData",c:30011,d:"payresultInfo为: "+JSON.stringify(s)}),i.setData({directed:!1,payTitle:c.orderTitle||"",descTxt:s.name,descSubTxt:s.caption,payTxt:"使用 微信支付分 授权",loading:!1})):i.setData({directed:!1,payTitle:r.payTitle,payTxt:"去开通",isWXHF:!0}),i.setData({expireTime:c.orderValidity||0,creditDeductionShowInfo:d.creditDeductionShowInfo,creditDeductionInfo:d.creditDeductionInfo,isCreditDeductionEffective:d.isCreditDeductionEffective,deductionAmount:d.deductionAmount,restAmount:d.needAmount,isCftAccount:d.isCftAccount}),u||e.payUtils.showCreditDeductionTip(d.creditDeductionStatus,d.creditDeductionShowInfo,!1),e.Business.sendUbtWrap((function(e){wx.j("QgS");var t={isCreditDeductionScene:d.isCreditDeductionScene,payOrderData:d};d.isCreditFullPay&&e({type:"warning",key:"holdpay-show-credit-full-error",level:"p2",desc:"后付出现积分全额抵扣场景"}),r.nopayment?e({key:"cashierShowErrorPage",desc:"收银台展示失败页面",extend:t}):"h5Init"===l||"sdkToPage"===l?(e({type:"chain",key:"cashierShowDone",desc:"收银台展示成功".concat(d.isCreditDeductionEffective?"-带积分":""),extend:t}),d.isCreditDeductionScene&&e({type:"info",key:"cashierShowDoneWithCreditDeduction",desc:"收银台展示成功(带积分)"})):e("pointNotEnough"===l?{key:"cashierRefreshDone",desc:"收银台刷新成功-积分不足场景",extend:t}:{type:"warning",key:"cashierShowAbnormal",desc:"收银台展示异常",extend:t})}))}},handlePay:function(){wx.j("CCh");var t=this;if(s)e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"handlePay-click-throttle",desc:"授权节流"})}));else{s=!0,setTimeout((function(){wx.j("JVq"),s=!1}),5e3),e.Business.sendUbtWrap((function(e){return e({key:"holdpay-submit-click",isClick:!0,desc:"后付页面-点击授权按钮"})}));try{r=!0,e.HoldPayCtrl.submitAndInvoke({restAmount:t.data.restAmount,submitCallBack:function(e){wx.j("SxJ"),t.setData({showSms:!0,showPhoneNo:e.showPhoneNo,sendPhone:e.sendPhone,payToken:e.payToken,sendPhoneAreaCode:e.sendPhoneAreaCode})}})}catch(t){e.Business.sendUbt({actionType:"toInvokeWxScore catch error",c:30043,d:"唤起授权catch",error:JSON.stringify(t)})}}},onUnload:function(){e.Business.clearTraceCount(!1),e.Business.sendUbtWrap((function(e){return e({type:"chain",key:"holdpay-unLoad",desc:"退出后付页",isPageHook:!0})}))},onSmsClose:function(){wx.j("yyb"),e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"holdpay-close-sms",desc:"后付页面-点击关闭短息浮层按钮"})})),this.setData({showSms:!1})},onSmsSubmitPay:function(t){var n=this;wx.j("vSy");e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"holdpay-sms-submit-click",desc:"后付页面-点击短信浮层提交按钮",extend:t})}));var o=e.holdPayStore.getData("res303"),i={vChainToken:o.vChainToken,riskAndPwdInfos:[{riskVerifyToken:t.detail.riskVerifyToken,verifyCodeType:t.detail.verifyCodeType,verifyRequestId:t.detail.verifyRequestId}]};e.HoldPayCtrl.submitAndInvoke({isSmsSubmit:!0,paymentTraceId:o.paymentTraceId,restAmount:this.data.restAmount,riskParam:i,smsSubmitCallBack:function(){wx.j("txz"),n.setData({showSms:!1})}})},setPageStatus:function(t){wx.j("FEK"),e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"unused-call",level:"p2",desc:"setPageStatus 被调用了"})}));var n=t._payToken,o=t.payTitle,a=t.extData,r=t.wxScoreChannel,s=t.resultParams,c=t.isWxScoreConfirmChannel,d=t.thirdPayRes;i.isWxScoreConfirmChannel=c,i.payToken=n,c?(i.resultParams=s,setTimeout((function(){wx.j("0sZ"),i.setData({directed:!1,payTitle:o,descTxt:"微信支付分"+d.brandname,descSubTxt:d.paytip,payTxt:"使用 微信支付分 授权",loading:!1,navigatorData:{appId:"wxd8f3793ea3b935b8",pathUrl:"pages/use/use"},extData:a})}),500)):r&&(i.resultParams=s,i.setData({directed:!1,payTitle:o,descTxt:"微信支付分"+d.brandname,descSubTxt:d.paytip,payTxt:"使用 微信支付分 授权",loading:!1,navigatorData:{appId:"wxd8f3793ea3b935b8",pathUrl:"pages/use/enable"},extData:a}))},routineCtrl:function(){wx.j("C3Y"),e.Business.sendUbtWrap((function(t){return t({type:"warning",key:"param-check-error",level:"p1",desc:"后付页面参数校验失败（payToken为空）",extend:{scene:e.cwx.scene}})}));try{e.cwx.hideToast(),e.cwx.hideLoading(),e.cwx.showModal({title:"提示",content:"参数错误，请重试",confirmText:"确定",showCancel:!1,success:function(t){(wx.j("m3u"),t.confirm)&&e.cwx.getCurrentPage().navigateBack({type:"eback"})}})}catch(e){console.error(e)}},onShow:function(){var t=this,n=e.cwx.scene,o=e.cwx.referrerInfo,i=void 0===o?{}:o;if(console.log(n),console.log("referrerInfo",i),1038==n&&r){r=!1;var a=i.appId;try{e.Business.sendUbtWrap((function(e){return e({type:"wxd8f3793ea3b935b8"==a?"chain":"info",key:"miniProgramBack-".concat(n,"-").concat(a),desc:"wxd8f3793ea3b935b8"==a?"微信分返回后付页面-".concat(t.isWxScoreConfirmChannel?"需确认":"免确认"):"其他小程序返回",extend:{scene:n,referrerInfo:i}})}))}catch(e){}"wxd8f3793ea3b935b8"==a&&(!function(t){wx.j("vWk"),t=t||"";try{e.cwx.showLoading({title:t,mask:!0})}catch(n){e.cwx.showToast({title:t,icon:"loading",duration:1e4,mask:!0})}}("加载中.."),t.isWxScoreConfirmChannel?e.HoldPayCtrl.getScoreConfrimResult():setTimeout((function(){wx.j("KUQ"),e.HoldPayCtrl.GetHoldResult({restAmount:t.data.restAmount,submitCallBack:function(e){wx.j("kdw"),t.setData({showSms:!0,showPhoneNo:e.showPhoneNo,sendPhone:e.sendPhone,payToken:e.payToken,sendPhoneAreaCode:e.sendPhoneAreaCode})}})}),300))}},getBackParams:function(n,i){wx.j("Gpb"),e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"unused-call",level:"p2",desc:"holdpay getBackParams 被调用了"})}));var a=o.get()||{},r=t.get()||{},s={orderID:a.oid||"",busType:a.bustype||"",price:a.amount||""};return void 0!==i&&(s.Status=i),r.realoid&&(s.orderID=r.realoid),2==n?(delete s.payType,s.ErrorCode=888,s.ErrorMessage=""):4==n?(delete s.payType,s.ErrorCode=a.ErrorCode,s.ErrorMessage=a.ErrorMessage):3==n&&delete s.payType,s},redirectUrl:function(t,n){wx.j("ukA");var i=o.get()||{},a=e.Util.pageQueryStr(n),r=i[t]||"";r=e.Util.appendQuery(r,a),e.Business.sendUbtTrace({a:"redirectUrl",c:1001010,dd:"跳转直连回跳URL地址解析完成",d:"redirectUrl  URL::::"+r}),e.cwx.component.cwebview({data:{url:encodeURIComponent(r),needLogin:!0}}),e.Business.clearStore()},showamt:function(){wx.j("f0c");var t=(a.get()||{}).frontData.withholdProtocolUrl;e.cwx.component.cwebview({data:{url:encodeURIComponent(t)}});try{e.Business.sendUbt({type:"click",isClickTrace:"1",clickName:"riskSmsProtocol",a:"show.amount",c:30040,dd:"跳转协议："+t})}catch(e){}},onTapCreditInfo:function(){var t=this;wx.j("UgR");try{e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"holdpay-credit-detail-click",desc:"后付页面-点击积分抵扣规则详情按钮"})}));var n=this.data.creditDeductionShowInfo&&this.data.creditDeductionShowInfo.tipUrl;n?e.payUtils.openWebview({url:n,needLogin:!0,isNavigate:!0,pageTitle:{title:"微信授权"}}):e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"holdpay-onTapCreditInfo-error",error:new Error("No tipUrl"),extend:t.data.creditDeductionShowInfo})}))}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"holdpay-onTapCreditInfo-error",error:t})}))}}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/release/holdpay/index.js'});require("pages/paynew/component/release/holdpay/index.js");;__wxRoute = "pages/paynew/component/stable/countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/stable/countdown/index.js";define("pages/paynew/component/stable/countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("./countdown"));Component({externalClasses:["l-class","l-class-time"],behaviors:[e.default],properties:{typeTag:{type:Boolean,value:!0},prefix:{type:String,value:"剩余时间："},doneText:{type:String,value:"授权超时，请重新下单"}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/stable/countdown/index.js'});require("pages/paynew/component/stable/countdown/index.js");;__wxRoute = "pages/paynew/component/stable/holdpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/stable/holdpay/index.js";define("pages/paynew/component/stable/holdpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../payMidstage"),t=e.paymentStore.PayResultOrderStore(),n=e.paymentStore.HoldResultOrderStore(),o=e.paymentStore.HoldTokenStore(),i=null,a=e.paymentStore.WxscoreStore(),r=!1,s=!1,c={};Component({properties:{options:{}},data:{payTitle:"",nopayment:!1,descTxt:"微信支付授权扣款",payTxt:"去开通",loading:!0,amt:!1,isWXHF:!1,fromed:!1,hasHold:!1,directed:!1,navigatorData:{appId:"wxbd687630cd02ce1d",pathUrl:"pages/index/index"},thirdPayRes:null,extData:{},expireTime:0,navbarData:{title:"微信授权",customBack:!0,showBack:!0},quickPayAgreementTitle:"订单扣款协议",isCreditDeductionEffective:!1,isCftAccount:!1,showSms:!1,showPhoneNo:"",sendPhone:"",sendPhoneAreaCode:"",payToken:""},lifetimes:{created:function(){this.onBack=this.onBack.bind(this),this.onCountEnd=this.onCountEnd.bind(this),this.onLoad=this.onLoad.bind(this),this.initData=this.initData.bind(this),this.handlePay=this.handlePay.bind(this),this.onUnload=this.onUnload.bind(this),this.onSmsClose=this.onSmsClose.bind(this),this.onSmsSubmitPay=this.onSmsSubmitPay.bind(this),this.setPageStatus=this.setPageStatus.bind(this),this.routineCtrl=this.routineCtrl.bind(this),this.onShow=this.onShow.bind(this),this.getBackParams=this.getBackParams.bind(this),this.redirectUrl=this.redirectUrl.bind(this),this.showamt=this.showamt.bind(this),this.initObserver=this.initObserver.bind(this),this.removeObserver=this.removeObserver.bind(this),this.navigatorState=0,this.isWxScoreConfirmChannel=!1},attached:function(){this.initObserver(),this.onLoad(this.properties.options)},detached:function(){this.removeObserver(),this.onUnload()}},methods:{onBack:function(){wx.j("j5c"),e.Business.sendUbt({type:"click",clickName:"postPayBack",actionType:"holdpay_back_click",c:30012,d:"点击左上角回退"}),e.HoldPayCtrl.eBack({rc:2,delay:0,title:"用户取消"})},onCountEnd:function(){wx.j("y9d"),wx.showModal({title:"超过授权时限，请重新下单",showCancel:!1,success:function(){wx.j("ebt"),e.HoldPayCtrl.eBack({rc:5,delay:0,title:"授权超时"})}})},onLoad:function(t){var n=this;if(i=n,e.Business.sendUbtWrap((function(e){return e({type:"chain",key:"holdpay_onload",desc:"后付页加载",isPageHook:!0,extend:{options:t}})})),t.tradeNo){var o={tradeNo:t.tradeNo,sBackUrl:t.sBackUrl&&decodeURIComponent(t.sBackUrl),eBackUrl:t.eBackUrl&&decodeURIComponent(t.eBackUrl)};e.HoldPayCtrl.initH5(o,(function(){return n.initData({scene:"h5Init"})}))}else t.suc303?(console.log("suc303 api调用跳转过来",t),this.setData({loading:!1}),"true"==t.isConfirm&&(console.log("suc303 需确认"),this.isWxScoreConfirmChannel=!0),n.initData({scene:"sdkToPage"})):n.routineCtrl()},initObserver:function(){wx.j("V7z");try{var t=this;Object.keys(c).length&&e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"observer-not-clear",desc:"后付页面上次监听事件未移除",extend:{keys:Object.keys(c),observerRemoveFunMap:c},reportError:!1})})),t.removeObserver(),c["weixin-pay-holdpay-show"]=e.payUtils.addObserver("weixin-pay-holdpay-show",(function(){wx.j("Jri"),e.Business.sendUbtWrap((function(e){return e({key:"holdpay_onshow_event",desc:"后付页面 onshow 事件触发"})})),t.onShow.call(t)})),c["weixin-pay-holdpay-refresh"]=e.payUtils.addObserver("weixin-pay-holdpay-refresh",(function(n){wx.j("v70"),e.Business.sendUbtWrap((function(e){return e({key:"holdpay_refresh_event",desc:"".concat("weixin-pay-holdpay-refresh","事件触发"),extend:{value:n}})})),n&&"POINT_NOT_ENOUGH"===n.scene&&t.initData.call(t,{scene:"pointNotEnough"})}))}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"holdpay-initObserver-error",error:t})}))}},removeObserver:function(){wx.j("iQP");try{e.Business.sendUbtWrap((function(e){return e({key:"holdpay_start_remove_event",desc:"后付页面开始移除事件",extend:{keys:Object.keys(c),observerRemoveFunMap:c}})})),Object.keys(c).forEach((function(e){wx.j("kLq"),c[e]&&c[e]()})),c={}}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"holdpay-removeObserver-error",error:t})}))}},initData:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("yzT");var i=this,r=a.get(),s=n.get()||{},c=o.get()||{},d=e.holdPayStore.getData("orderDetail"),l=t&&t.scene||"",h=l&&"pointNotEnough"===l;if(e.Business.sendUbt({actionType:"holdpay_initData",a:"holdpay-initData",c:30013,d:"orderDetail为: "+JSON.stringify(c)}),console.log("---------orderDetail start----------------"),console.log(c),console.log(s),console.log("---------orderDetail end------------------"),e._.isObject(r)){if(r.frontData&&r.frontData&&r.frontData.quickPayAgreementTitle&&i.setData({quickPayAgreementTitle:r.frontData.quickPayAgreementTitle}),r.nopayment)return void i.setData({nopayment:r.nopayment});var u=r.wxScoreChannel,p=r.isWxScoreConfirmChannel;i.isWxScoreConfirmChannel=p,p?i.setData({directed:!1,payTitle:c.orderTitle||"",descTxt:s.name,descSubTxt:s.caption,payTxt:"使用 微信支付分 授权",loading:!1}):u?(e.Business.sendUbt({actionType:"holdpay_initData_wxScoreChannel",a:"holdpay-initData",c:30011,d:"payresultInfo为: "+JSON.stringify(s)}),i.setData({directed:!1,payTitle:c.orderTitle||"",descTxt:s.name,descSubTxt:s.caption,payTxt:"使用 微信支付分 授权",loading:!1})):i.setData({directed:!1,payTitle:r.payTitle,payTxt:"去开通",isWXHF:!0}),i.setData({expireTime:c.orderValidity||0,creditDeductionShowInfo:d.creditDeductionShowInfo,creditDeductionInfo:d.creditDeductionInfo,isCreditDeductionEffective:d.isCreditDeductionEffective,deductionAmount:d.deductionAmount,restAmount:d.needAmount,isCftAccount:d.isCftAccount}),h||e.payUtils.showCreditDeductionTip(d.creditDeductionStatus,d.creditDeductionShowInfo,!1),e.Business.sendUbtWrap((function(e){wx.j("Ayh");var t={isCreditDeductionScene:d.isCreditDeductionScene,payOrderData:d};d.isCreditFullPay&&e({type:"warning",key:"holdpay-show-credit-full-error",level:"p2",desc:"后付出现积分全额抵扣场景"}),r.nopayment?e({key:"cashierShowErrorPage",desc:"收银台展示失败页面",extend:t}):"h5Init"===l||"sdkToPage"===l?(e({type:"chain",key:"cashierShowDone",desc:"收银台展示成功".concat(d.isCreditDeductionEffective?"-带积分":""),extend:t}),d.isCreditDeductionScene&&e({type:"info",key:"cashierShowDoneWithCreditDeduction",desc:"收银台展示成功(带积分)"})):e("pointNotEnough"===l?{key:"cashierRefreshDone",desc:"收银台刷新成功-积分不足场景",extend:t}:{type:"warning",key:"cashierShowAbnormal",desc:"收银台展示异常",extend:t})}))}},handlePay:function(){wx.j("Zd9");var t=this;if(s)e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"handlePay-click-throttle",desc:"授权节流"})}));else{s=!0,setTimeout((function(){wx.j("3q1"),s=!1}),5e3),e.Business.sendUbtWrap((function(e){return e({key:"holdpay-submit-click",isClick:!0,desc:"后付页面-点击授权按钮"})}));try{r=!0,e.HoldPayCtrl.submitAndInvoke({restAmount:t.data.restAmount,submitCallBack:function(e){wx.j("bP1"),t.setData({showSms:!0,showPhoneNo:e.showPhoneNo,sendPhone:e.sendPhone,payToken:e.payToken,sendPhoneAreaCode:e.sendPhoneAreaCode})}})}catch(t){e.Business.sendUbt({actionType:"toInvokeWxScore catch error",c:30043,d:"唤起授权catch",error:JSON.stringify(t)})}}},onUnload:function(){e.Business.clearTraceCount(!1),e.Business.sendUbtWrap((function(e){return e({type:"chain",key:"holdpay-unLoad",desc:"退出后付页",isPageHook:!0})}))},onSmsClose:function(){wx.j("UIK"),e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"holdpay-close-sms",desc:"后付页面-点击关闭短息浮层按钮"})})),this.setData({showSms:!1})},onSmsSubmitPay:function(t){var n=this;wx.j("Qqj");e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"holdpay-sms-submit-click",desc:"后付页面-点击短信浮层提交按钮",extend:t})}));var o=e.holdPayStore.getData("res303"),i={vChainToken:o.vChainToken,riskAndPwdInfos:[{riskVerifyToken:t.detail.riskVerifyToken,verifyCodeType:t.detail.verifyCodeType,verifyRequestId:t.detail.verifyRequestId}]};e.HoldPayCtrl.submitAndInvoke({isSmsSubmit:!0,paymentTraceId:o.paymentTraceId,restAmount:this.data.restAmount,riskParam:i,smsSubmitCallBack:function(){wx.j("aDp"),n.setData({showSms:!1})}})},setPageStatus:function(t){wx.j("EK5"),e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"unused-call",level:"p2",desc:"setPageStatus 被调用了"})}));var n=t._payToken,o=t.payTitle,a=t.extData,r=t.wxScoreChannel,s=t.resultParams,c=t.isWxScoreConfirmChannel,d=t.thirdPayRes;i.isWxScoreConfirmChannel=c,i.payToken=n,c?(i.resultParams=s,setTimeout((function(){wx.j("vaf"),i.setData({directed:!1,payTitle:o,descTxt:"微信支付分"+d.brandname,descSubTxt:d.paytip,payTxt:"使用 微信支付分 授权",loading:!1,navigatorData:{appId:"wxd8f3793ea3b935b8",pathUrl:"pages/use/use"},extData:a})}),500)):r&&(i.resultParams=s,i.setData({directed:!1,payTitle:o,descTxt:"微信支付分"+d.brandname,descSubTxt:d.paytip,payTxt:"使用 微信支付分 授权",loading:!1,navigatorData:{appId:"wxd8f3793ea3b935b8",pathUrl:"pages/use/enable"},extData:a}))},routineCtrl:function(){wx.j("IEs"),e.Business.sendUbtWrap((function(t){return t({type:"warning",key:"param-check-error",level:"p1",desc:"后付页面参数校验失败（payToken为空）",extend:{scene:e.cwx.scene}})}));try{e.cwx.hideToast(),e.cwx.hideLoading(),e.cwx.showModal({title:"提示",content:"参数错误，请重试",confirmText:"确定",showCancel:!1,success:function(t){(wx.j("Fa1"),t.confirm)&&e.cwx.getCurrentPage().navigateBack({type:"eback"})}})}catch(e){console.error(e)}},onShow:function(){var t=this,n=e.cwx.scene,o=e.cwx.referrerInfo,i=void 0===o?{}:o;if(console.log(n),console.log("referrerInfo",i),1038==n&&r){r=!1;var a=i.appId;try{e.Business.sendUbtWrap((function(e){return e({type:"wxd8f3793ea3b935b8"==a?"chain":"info",key:"miniProgramBack-".concat(n,"-").concat(a),desc:"wxd8f3793ea3b935b8"==a?"微信分返回后付页面-".concat(t.isWxScoreConfirmChannel?"需确认":"免确认"):"其他小程序返回",extend:{scene:n,referrerInfo:i}})}))}catch(e){}"wxd8f3793ea3b935b8"==a&&(!function(t){wx.j("x9k"),t=t||"";try{e.cwx.showLoading({title:t,mask:!0})}catch(n){e.cwx.showToast({title:t,icon:"loading",duration:1e4,mask:!0})}}("加载中.."),t.isWxScoreConfirmChannel?e.HoldPayCtrl.getScoreConfrimResult():setTimeout((function(){wx.j("NO0"),e.HoldPayCtrl.GetHoldResult({restAmount:t.data.restAmount,submitCallBack:function(e){wx.j("Bol"),t.setData({showSms:!0,showPhoneNo:e.showPhoneNo,sendPhone:e.sendPhone,payToken:e.payToken,sendPhoneAreaCode:e.sendPhoneAreaCode})}})}),300))}},getBackParams:function(n,i){wx.j("Frd"),e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"unused-call",level:"p2",desc:"holdpay getBackParams 被调用了"})}));var a=o.get()||{},r=t.get()||{},s={orderID:a.oid||"",busType:a.bustype||"",price:a.amount||""};return void 0!==i&&(s.Status=i),r.realoid&&(s.orderID=r.realoid),2==n?(delete s.payType,s.ErrorCode=888,s.ErrorMessage=""):4==n?(delete s.payType,s.ErrorCode=a.ErrorCode,s.ErrorMessage=a.ErrorMessage):3==n&&delete s.payType,s},redirectUrl:function(t,n){wx.j("DKm");var i=o.get()||{},a=e.Util.pageQueryStr(n),r=i[t]||"";r=e.Util.appendQuery(r,a),e.Business.sendUbtTrace({a:"redirectUrl",c:1001010,dd:"跳转直连回跳URL地址解析完成",d:"redirectUrl  URL::::"+r}),e.cwx.component.cwebview({data:{url:encodeURIComponent(r),needLogin:!0}}),e.Business.clearStore()},showamt:function(){wx.j("QWG");var t=(a.get()||{}).frontData.withholdProtocolUrl;e.cwx.component.cwebview({data:{url:encodeURIComponent(t)}});try{e.Business.sendUbt({type:"click",isClickTrace:"1",clickName:"riskSmsProtocol",a:"show.amount",c:30040,dd:"跳转协议："+t})}catch(e){}},onTapCreditInfo:function(){var t=this;wx.j("aPi");try{e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"holdpay-credit-detail-click",desc:"后付页面-点击积分抵扣规则详情按钮"})}));var n=this.data.creditDeductionShowInfo&&this.data.creditDeductionShowInfo.tipUrl;n?e.payUtils.openWebview({url:n,needLogin:!0,isNavigate:!0,pageTitle:{title:"微信授权"}}):e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"holdpay-onTapCreditInfo-error",error:new Error("No tipUrl"),extend:t.data.creditDeductionShowInfo})}))}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"holdpay-onTapCreditInfo-error",error:t})}))}}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/stable/holdpay/index.js'});require("pages/paynew/component/stable/holdpay/index.js");;__wxRoute = "pages/paynew/holdpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/holdpay/index.js";define("pages/paynew/holdpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../cwx/cwx.js"),a=require("../../thirdPlugin/paynew/common/utils.js");(0,n.CPage)({pageId:"10320674321",data:{currentVersion:"",options:{}},onLoad:function(n){var r=this;(0,a.getAbTestVersionAndTrace)(e(e({},n),{},{loadingText:"服务获取中..",traceKey:"holdpay_onLoad",fullChainParams:{bus:"post_payment",type:"H5",disable:n.suc303}})).then((function(e){var a=e.value;wx.j("CBW"),r.setData({currentVersion:a,options:n})}))},onShow:function(){n.cwx.Observer.noti("weixin-pay-holdpay-show",{})}});
},{isPage:true,isComponent:true,currentFile:'pages/paynew/holdpay/index.js'});require("pages/paynew/holdpay/index.js");$gwx38_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_2 || [];
function gz$gwx38_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
Z([[7],[3,'weiChatPay']])
Z([a,[3,'pay-index-container '],[[2,'?:'],[[7],[3,'nopayment']],[1,'hideview'],[1,'']]])
Z([3,'detail-titlebox'])
Z([[7],[3,'isCreditDeductionEffective']])
Z([[12],[[6],[[7],[3,'util']],[3,'isNoEmptyObject']],[[5],[[7],[3,'orderSummary']]]])
Z([[7],[3,'walletShowInfo']])
Z([3,'onSelectWallet'])
Z([3,'pay-order-method'])
Z([[7],[3,'walletSelectAmount']])
Z([[7],[3,'isCreditFullPay']])
Z([3,'pay-credit-wrap'])
Z(z[5])
Z(z[6])
Z([[7],[3,'showSms']])
Z([3,'onSmsClose'])
Z([3,'onSmsSubmitpay'])
Z([[7],[3,'isCftAccount']])
Z([[7],[3,'payToken']])
Z([[7],[3,'sendPhone']])
Z([[7],[3,'sendPhoneAreaCode']])
Z([[7],[3,'showPhoneNo']])
Z([[7],[3,'showDetail']])
Z([3,'onDetailClose'])
Z([[7],[3,'deductionAmount']])
Z([[7],[3,'orderSummary']])
Z([[7],[3,'res102']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_1
}
function gz$gwx38_XC_2_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_2)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_2
__WXML_GLOBAL__.ops_cached.$gwx38_XC_2_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'open-box'])
Z([3,'openBox'])
Z([3,'main'])
Z([[2,'>'],[[6],[[7],[3,'customTitle']],[3,'length']],[1,0]])
Z([[2,'=='],[[7],[3,'titleType']],[1,0]])
Z([[2,'=='],[[7],[3,'titleType']],[1,1]])
Z([[2,'=='],[[7],[3,'titleType']],[1,2]])
Z([[2,'=='],[[7],[3,'titleType']],[1,3]])
Z([3,'middle'])
Z([[6],[[7],[3,'KOrderTips']],[3,'KOrderTipsContent']])
Z([[2,'>'],[[6],[[7],[3,'KOrderDetail']],[3,'length']],[1,0]])
Z([3,'detail'])
Z([[7],[3,'KOrderDetail']])
Z([3,'detail-item'])
Z([[2,'>'],[[6],[[6],[[7],[3,'detail']],[3,'KOrderDetailMinor']],[3,'length']],[1,0]])
Z([3,'minor'])
Z([[6],[[7],[3,'detail']],[3,'KOrderDetailMinor']])
Z([3,''])
Z([3,'normal'])
Z([[6],[[7],[3,'minor']],[3,'KOrderDetailMinorValue']])
Z([[6],[[7],[3,'minor']],[3,'KOrderDetailMinorComment']])
Z([[7],[3,'deductionText']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_2_2);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_2
}
function gz$gwx38_XC_2_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_3)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_3
__WXML_GLOBAL__.ops_cached.$gwx38_XC_2_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
Z([[7],[3,'weiChatPay']])
Z([a,[3,'pay-index-container '],[[2,'?:'],[[7],[3,'nopayment']],[1,'hideview'],[1,'']]])
Z([3,'detail-titlebox'])
Z([[7],[3,'isCreditDeductionEffective']])
Z([[12],[[6],[[7],[3,'util']],[3,'isNoEmptyObject']],[[5],[[7],[3,'orderSummary']]]])
Z([[7],[3,'walletShowInfo']])
Z([3,'onSelectWallet'])
Z([3,'pay-order-method'])
Z([[7],[3,'walletSelectAmount']])
Z([[7],[3,'isCreditFullPay']])
Z([3,'pay-credit-wrap'])
Z(z[5])
Z(z[6])
Z([[7],[3,'showSms']])
Z([3,'onSmsClose'])
Z([3,'onSmsSubmitpay'])
Z([[7],[3,'isCftAccount']])
Z([[7],[3,'payToken']])
Z([[7],[3,'sendPhone']])
Z([[7],[3,'sendPhoneAreaCode']])
Z([[7],[3,'showPhoneNo']])
Z([[7],[3,'showDetail']])
Z([3,'onDetailClose'])
Z([[7],[3,'deductionAmount']])
Z([[7],[3,'orderSummary']])
Z([[7],[3,'res102']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_2_3);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_3
}
function gz$gwx38_XC_2_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_4)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_4
__WXML_GLOBAL__.ops_cached.$gwx38_XC_2_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'open-box'])
Z([3,'openBox'])
Z([3,'main'])
Z([[2,'>'],[[6],[[7],[3,'customTitle']],[3,'length']],[1,0]])
Z([[2,'=='],[[7],[3,'titleType']],[1,0]])
Z([[2,'=='],[[7],[3,'titleType']],[1,1]])
Z([[2,'=='],[[7],[3,'titleType']],[1,2]])
Z([[2,'=='],[[7],[3,'titleType']],[1,3]])
Z([3,'middle'])
Z([[6],[[7],[3,'KOrderTips']],[3,'KOrderTipsContent']])
Z([[2,'>'],[[6],[[7],[3,'KOrderDetail']],[3,'length']],[1,0]])
Z([3,'detail'])
Z([[7],[3,'KOrderDetail']])
Z([3,'detail-item'])
Z([[2,'>'],[[6],[[6],[[7],[3,'detail']],[3,'KOrderDetailMinor']],[3,'length']],[1,0]])
Z([3,'minor'])
Z([[6],[[7],[3,'detail']],[3,'KOrderDetailMinor']])
Z([3,''])
Z([3,'normal'])
Z([[6],[[7],[3,'minor']],[3,'KOrderDetailMinorValue']])
Z([[6],[[7],[3,'minor']],[3,'KOrderDetailMinorComment']])
Z([[7],[3,'deductionText']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_2_4);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_4
}
function gz$gwx38_XC_2_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_5)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_5
__WXML_GLOBAL__.ops_cached.$gwx38_XC_2_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'currentVersion']],[1,'ab_release']])
Z([[7],[3,'options']])
Z([[2,'==='],[[7],[3,'currentVersion']],[1,'ab_stable']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_2_5);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_2_5
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_2=true;
var x=['./pages/paynew/component/release/directpay/index.wxml','./pages/paynew/component/release/orderDetail/index.wxml','./pages/paynew/component/stable/directpay/index.wxml','./pages/paynew/component/stable/orderDetail/index.wxml','./pages/paynew/directpay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_2_1()
var x5=_mz(z,'nav-bar',['bindback',0,'navbarData',1],[],e,s,gg)
_(r,x5)
var e2=_v()
_(r,e2)
if(_oz(z,2,e,s,gg)){e2.wxVkey=1
var o6=_n('view')
_rz(z,o6,'class',3,e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',4,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,5,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,6,e,s,gg)){o0.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
_(o6,c8)
var f7=_v()
_(o6,f7)
if(_oz(z,7,e,s,gg)){f7.wxVkey=1
var cAB=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,10,e,s,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
_(f7,cAB)
}
f7.wxXCkey=1
_(e2,o6)
}
else if(_oz(z,11,e,s,gg)){e2.wxVkey=2
var lCB=_n('view')
_rz(z,lCB,'class',12,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,13,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,14,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(e2,lCB)
}
var b3=_v()
_(r,b3)
if(_oz(z,15,e,s,gg)){b3.wxVkey=1
var eFB=_mz(z,'sms-comp',['bind:smsclose',16,'bind:submitpay',1,'isCftAccount',2,'payToken',3,'sendPhone',4,'sendPhoneAreaCode',5,'showPhoneNo',6],[],e,s,gg)
_(b3,eFB)
}
var o4=_v()
_(r,o4)
if(_oz(z,23,e,s,gg)){o4.wxVkey=1
var bGB=_mz(z,'detail-comp',['bind:detailclose',24,'deductionAmount',1,'orderSummary',2,'res102',3],[],e,s,gg)
_(o4,bGB)
}
e2.wxXCkey=1
b3.wxXCkey=1
b3.wxXCkey=3
o4.wxXCkey=1
o4.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx38_XC_2_2()
var xIB=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',3,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,4,e,s,gg)){fKB.wxVkey=1
var hMB=_n('view')
var oNB=_v()
_(hMB,oNB)
if(_oz(z,5,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,6,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(hMB,oPB)
if(_oz(z,7,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(hMB,lQB)
if(_oz(z,8,e,s,gg)){lQB.wxVkey=1
}
oNB.wxXCkey=1
cOB.wxXCkey=1
oPB.wxXCkey=1
lQB.wxXCkey=1
_(fKB,hMB)
}
var aRB=_n('view')
_rz(z,aRB,'class',9,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,10,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,11,e,s,gg)){eTB.wxVkey=1
var bUB=_v()
_(eTB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_n('view')
_rz(z,h1B,'class',14,oXB,xWB,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,15,oXB,xWB,gg)){o2B.wxVkey=1
var c3B=_v()
_(o2B,c3B)
var o4B=function(a6B,l5B,t7B,gg){
var b9B=_n('view')
_rz(z,b9B,'class',19,a6B,l5B,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,20,a6B,l5B,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(b9B,xAC)
if(_oz(z,21,a6B,l5B,gg)){xAC.wxVkey=1
}
o0B.wxXCkey=1
xAC.wxXCkey=1
_(t7B,b9B)
return t7B
}
c3B.wxXCkey=2
_2z(z,17,o4B,oXB,xWB,gg,c3B,'minor','index','')
}
else{o2B.wxVkey=2
}
o2B.wxXCkey=1
_(fYB,h1B)
return fYB
}
bUB.wxXCkey=2
_2z(z,13,oVB,e,s,gg,bUB,'detail','index','')
}
tSB.wxXCkey=1
eTB.wxXCkey=1
_(oJB,aRB)
var cLB=_v()
_(oJB,cLB)
if(_oz(z,22,e,s,gg)){cLB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
_(xIB,oJB)
_(r,xIB)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx38_XC_2_3()
var oFC=_mz(z,'nav-bar',['bindback',0,'navbarData',1],[],e,s,gg)
_(r,oFC)
var fCC=_v()
_(r,fCC)
if(_oz(z,2,e,s,gg)){fCC.wxVkey=1
var cGC=_n('view')
_rz(z,cGC,'class',3,e,s,gg)
var lIC=_n('view')
_rz(z,lIC,'class',4,e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,5,e,s,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,6,e,s,gg)){tKC.wxVkey=1
}
aJC.wxXCkey=1
tKC.wxXCkey=1
_(cGC,lIC)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,7,e,s,gg)){oHC.wxVkey=1
var eLC=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,10,e,s,gg)){bMC.wxVkey=1
}
bMC.wxXCkey=1
_(oHC,eLC)
}
oHC.wxXCkey=1
_(fCC,cGC)
}
else if(_oz(z,11,e,s,gg)){fCC.wxVkey=2
var oNC=_n('view')
_rz(z,oNC,'class',12,e,s,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,13,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,14,e,s,gg)){oPC.wxVkey=1
}
xOC.wxXCkey=1
oPC.wxXCkey=1
_(fCC,oNC)
}
var cDC=_v()
_(r,cDC)
if(_oz(z,15,e,s,gg)){cDC.wxVkey=1
var fQC=_mz(z,'sms-comp',['bind:smsclose',16,'bind:submitpay',1,'isCftAccount',2,'payToken',3,'sendPhone',4,'sendPhoneAreaCode',5,'showPhoneNo',6],[],e,s,gg)
_(cDC,fQC)
}
var hEC=_v()
_(r,hEC)
if(_oz(z,23,e,s,gg)){hEC.wxVkey=1
var cRC=_mz(z,'detail-comp',['bind:detailclose',24,'deductionAmount',1,'orderSummary',2,'res102',3],[],e,s,gg)
_(hEC,cRC)
}
fCC.wxXCkey=1
cDC.wxXCkey=1
cDC.wxXCkey=3
hEC.wxXCkey=1
hEC.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx38_XC_2_4()
var oTC=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var cUC=_n('view')
_rz(z,cUC,'class',3,e,s,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,4,e,s,gg)){oVC.wxVkey=1
var aXC=_n('view')
var tYC=_v()
_(aXC,tYC)
if(_oz(z,5,e,s,gg)){tYC.wxVkey=1
}
var eZC=_v()
_(aXC,eZC)
if(_oz(z,6,e,s,gg)){eZC.wxVkey=1
}
var b1C=_v()
_(aXC,b1C)
if(_oz(z,7,e,s,gg)){b1C.wxVkey=1
}
var o2C=_v()
_(aXC,o2C)
if(_oz(z,8,e,s,gg)){o2C.wxVkey=1
}
tYC.wxXCkey=1
eZC.wxXCkey=1
b1C.wxXCkey=1
o2C.wxXCkey=1
_(oVC,aXC)
}
var x3C=_n('view')
_rz(z,x3C,'class',9,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,10,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,11,e,s,gg)){f5C.wxVkey=1
var c6C=_v()
_(f5C,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_n('view')
_rz(z,aBD,'class',14,c9C,o8C,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,15,c9C,o8C,gg)){tCD.wxVkey=1
var eDD=_v()
_(tCD,eDD)
var bED=function(xGD,oFD,oHD,gg){
var cJD=_n('view')
_rz(z,cJD,'class',19,xGD,oFD,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,20,xGD,oFD,gg)){hKD.wxVkey=1
}
var oLD=_v()
_(cJD,oLD)
if(_oz(z,21,xGD,oFD,gg)){oLD.wxVkey=1
}
hKD.wxXCkey=1
oLD.wxXCkey=1
_(oHD,cJD)
return oHD
}
eDD.wxXCkey=2
_2z(z,17,bED,c9C,o8C,gg,eDD,'minor','index','')
}
else{tCD.wxVkey=2
}
tCD.wxXCkey=1
_(o0C,aBD)
return o0C
}
c6C.wxXCkey=2
_2z(z,13,h7C,e,s,gg,c6C,'detail','index','')
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(cUC,x3C)
var lWC=_v()
_(cUC,lWC)
if(_oz(z,22,e,s,gg)){lWC.wxVkey=1
}
oVC.wxXCkey=1
lWC.wxXCkey=1
_(oTC,cUC)
_(r,oTC)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx38_XC_2_5()
var oND=_v()
_(r,oND)
if(_oz(z,0,e,s,gg)){oND.wxVkey=1
var lOD=_n('release-directpay')
_rz(z,lOD,'options',1,e,s,gg)
_(oND,lOD)
}
else if(_oz(z,2,e,s,gg)){oND.wxVkey=2
var aPD=_n('stable-directpay')
_rz(z,aPD,'options',3,e,s,gg)
_(oND,aPD)
}
else{oND.wxVkey=3
}
oND.wxXCkey=1
oND.wxXCkey=3
oND.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/release/directpay/index.wxml'] = [$gwx38_XC_2, './pages/paynew/component/release/directpay/index.wxml'];else __wxAppCode__['pages/paynew/component/release/directpay/index.wxml'] = $gwx38_XC_2( './pages/paynew/component/release/directpay/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/release/orderDetail/index.wxml'] = [$gwx38_XC_2, './pages/paynew/component/release/orderDetail/index.wxml'];else __wxAppCode__['pages/paynew/component/release/orderDetail/index.wxml'] = $gwx38_XC_2( './pages/paynew/component/release/orderDetail/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/stable/directpay/index.wxml'] = [$gwx38_XC_2, './pages/paynew/component/stable/directpay/index.wxml'];else __wxAppCode__['pages/paynew/component/stable/directpay/index.wxml'] = $gwx38_XC_2( './pages/paynew/component/stable/directpay/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/stable/orderDetail/index.wxml'] = [$gwx38_XC_2, './pages/paynew/component/stable/orderDetail/index.wxml'];else __wxAppCode__['pages/paynew/component/stable/orderDetail/index.wxml'] = $gwx38_XC_2( './pages/paynew/component/stable/orderDetail/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/directpay/index.wxml'] = [$gwx38_XC_2, './pages/paynew/directpay/index.wxml'];else __wxAppCode__['pages/paynew/directpay/index.wxml'] = $gwx38_XC_2( './pages/paynew/directpay/index.wxml' );
	;__wxRoute = "pages/paynew/component/release/directpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/release/directpay/index.js";define("pages/paynew/component/release/directpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../payMidstage"),t=e.paymentStore.PayWayStore(),n=e.paymentStore.PayParamsStore(),s={},i={};Component({properties:{options:{}},data:{nopayment:!1,payData:{},weiChatPay:!1,isCreditFullPay:!1,isCftAccount:!1,walletShowInfo:null,walletSelectAmount:null,walletInfos:null,restAmount:"0.00",showSms:!1,showPhoneNo:"",sendPhone:"",sendPhoneAreaCode:"",payToken:"",navbarData:{title:"安全收银台",customBack:!0,showBack:!0},showDetail:!1,orderSummary:{},res102:{},creditDeductionShowInfo:null,creditDeductionInfo:null,isCreditDeductionEffective:!1,deductionAmount:"0.00"},lifetimes:{created:function(){this.onLoad=this.onLoad.bind(this),this.dealRes102=this.dealRes102.bind(this),this.onBack=this.onBack.bind(this),this.onUnload=this.onUnload.bind(this),this.isInteger=this.isInteger.bind(this),this.weicatPaysubmit=this.weicatPaysubmit.bind(this),this.onSmsClose=this.onSmsClose.bind(this),this.onSelectWallet=this.onSelectWallet.bind(this),this.onSmsSubmitpay=this.onSmsSubmitpay.bind(this),this.onTapDetail=this.onTapDetail.bind(this),this.onDetailClose=this.onDetailClose.bind(this),this.initObserver=this.initObserver.bind(this),this.removeObserver=this.removeObserver.bind(this)},attached:function(){this.onLoad(this.properties.options)},detached:function(){this.onUnload()}},methods:{onBack:function(){wx.j("aYz"),e.Business.sendUbtWrap((function(e){return e({key:"directpay-on-back",desc:"预付页面-点击左上角回退",isClick:!0})})),wx.navigateBack()},onLoad:function(t){try{var n=this;t.isUsingWallet||e.Business.sendUbtWrap((function(e){return e({type:"chain",key:"directpay-pay-start",desc:"H5直连支付",extend:t,globalData:{payNewVersion:"1.0.1"}})})),e.Business.reportTraceLog({payToken:t.tradeNo||t.payToken,isDirect:!t.isUsingWallet}),e.Business.sendUbtWrap((function(n){wx.j("P2j");var s=e.cwx.canIUse("customNavbar"),i=getCurrentPages().length,r=i>=10;n({type:"chain",key:"directpay-onLoad",desc:"预付页面加载",isPageHook:!0,extend:{options:t,currentPageLength:i},globalDataNoPrefix:{env_osVersion:r?"overMaxPageLength":""}}),s||n({type:"info",key:"canNotUseCustomNavbar",desc:"不支持自定义导航栏"}),r&&n({type:"warning",level:"p2",key:"overMaxPageLength",desc:"当前页面堆栈大于等于限制",reportError:!1,extend:i})})),(0,e.openPaying)(),e.cwx.payment.traceNoW=1,e.cwx.payment.sendUbtTrace||(e.cwx.payment.sendUbtTrace=e.Business.sendUbtTrace);var s={};if(""==t||!t||e._.isEmpty(t))return e.cwx.showModal({title:"提示",content:"系统异常，请重新提交订单(10000-0)",showCancel:!1,success:function(){wx.j("FA7"),wx.navigateBack({delta:1})}}),void e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"param-check-error",level:"p1",desc:"预付页面参数校验失败（option为空）",extend:t})}));t.tradeNo&&(t.payToken=t.tradeNo),t.payToken||e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"param-check-error",level:"p1",desc:"预付页面参数校验失败（payToken为空）",extend:t})})),this.setData({payToken:t.payToken}),s.serverData=t,s.data=t||{},t.isUsingWallet?(e.Business.sendUbtWrap((function(e){return e({key:"directpay-from-sdk",desc:"预付页面加载-sdk跳转预付页面"})})),this.dealRes102({scene:"sdkToPage"})):(e.Business.sendUbtWrap((function(e){return e({key:"directpay-start-init",desc:"预付页面加载-开始初始化"})})),e.mainBusiness.init(s,!0,(function(){return n.dealRes102.call(n,{scene:"h5Init"})}))),this.initObserver()}catch(n){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p1",desc:"directpay-onload-catch-error",extend:t,error:n})}))}},initObserver:function(){wx.j("67O");try{var t=this;Object.keys(i).length&&e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"observer-not-clear",desc:"directpay页面上次监听事件未移除",extend:{keys:Object.keys(i),observerRemoveFunMap:i},reportError:!1})})),t.removeObserver(),i["weixin-pay-directpay-refresh"]=e.payUtils.addObserver("weixin-pay-directpay-refresh",(function(n){wx.j("akK"),e.Business.sendUbtWrap((function(e){return e({key:"directpay_refresh_event",desc:"".concat("weixin-pay-directpay-refresh","事件触发"),extend:{value:n}})}));var s=n&&"POINT_NOT_ENOUGH"===n.scene,i=n&&"WALLET_NOT_ENOUGH"===n.scene;(s||i)&&t.dealRes102.call(t,{scene:s?"pointNotEnough":"walletNotEnough"})}))}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"directpay-initObserver-error",error:t})}))}},removeObserver:function(){wx.j("faH");try{e.Business.sendUbtWrap((function(e){return e({key:"directpay_start_remove_event",desc:"directpay页面开始移除事件",extend:{keys:Object.keys(i),observerRemoveFunMap:i}})})),Object.keys(i).forEach((function(e){wx.j("SMB"),i[e]&&i[e]()})),i={}}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"directpay-removeObserver-error",error:t})}))}},dealRes102:function(){var s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("Zxh");try{e.Business.sendUbtWrap((function(e){return e({key:"directpay-dealRes102",desc:"预付页面-开始处理102数据",extend:{option:s}})}));var i=s&&s.scene||"",r=i&&"pointNotEnough"===i,a=e.prePayStore.getData("orderDetail")||{},o=e.Business.getOrderInfos(),c=a.needAmount,d=a.hasPrePayThirdPartyPayWay,u=a.isCreditFullPay,l=a.walletShowInfo;o.disp_Amount=c;var y={nopayment:!1,payData:o,weiChatPay:!1,isCreditFullPay:!1,walletShowInfo:l||null,walletSelectAmount:null,walletInfos:null,showSms:!1,showPhoneNo:"",sendPhone:"",sendPhoneAreaCode:"",showDetail:!1,restAmount:c,creditDeductionShowInfo:a.creditDeductionShowInfo,creditDeductionInfo:a.creditDeductionInfo,isCreditDeductionEffective:a.isCreditDeductionEffective,deductionAmount:a.deductionAmount,orderSummary:n.getAttr("orderSummary")||{},res102:t.get(),isCftAccount:a.isCftAccount};d?u?y.isCreditFullPay=!0:y.weiChatPay=!0:y.nopayment=!0,this.setData(y),e.Business.sendUbtWrap((function(e){wx.j("mfh");var t={isCreditFullPay:y.isCreditFullPay,weiChatPay:y.weiChatPay,isCreditDeductionScene:a.isCreditDeductionScene,payOrderData:a};y.nopayment?e({key:"cashierShowErrorPage",desc:"收银台展示失败页面",extend:t}):"h5Init"===i||"sdkToPage"===i?(e({type:"chain",key:"cashierShowDone",desc:"收银台展示成功".concat(y.isCreditFullPay?"-积分全额支付":y.isCreditDeductionEffective?"-带积分":""),extend:t}),a.isCreditDeductionScene&&e({type:"info",key:"cashierShowDoneWithCreditDeduction",desc:"收银台展示成功(带积分)".concat(y.isCreditFullPay?"-积分全额支付":"")})):e("pointNotEnough"===i?{key:"cashierRefreshDone",desc:"收银台刷新成功-积分不足场景",extend:t}:"walletNotEnough"===i?{key:"cashierRefreshDone",desc:"收银台刷新成功-钱包不足场景",extend:t}:{type:"warning",key:"cashierShowAbnormal",desc:"收银台展示异常",extend:t})})),r||e.payUtils.showCreditDeductionTip(a.creditDeductionStatus,a.creditDeductionShowInfo,"empty"===a.creditDeductionStatus)}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p1",desc:"directpay-dealRes102-catch-error",error:t})}))}},onTapCreditInfo:function(){var t=this;wx.j("Tcc");try{e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-credit-detail-click",desc:"预付页面-点击积分抵扣规则详情按钮"})}));var n=this.data.creditDeductionShowInfo&&this.data.creditDeductionShowInfo.tipUrl;n?e.payUtils.openWebview({url:n,needLogin:!0,isNavigate:!0,pageTitle:{title:"安全收银台"}}):e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"directpay-onTapCreditInfo-error",error:new Error("No tipUrl"),extend:t.data.creditDeductionShowInfo})}))}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"directpay-onTapCreditInfo-error",error:t})}))}},onUnload:function(){e.cwx.hideToast(),e.cwx.hideLoading(),this.removeObserver(),e.Business.clearTraceCount(!1),e.Business.sendUbtWrap((function(e){return e({type:"chain",key:"directpay-unLoad",desc:"预付页面卸载",isPageHook:!0})})),e.mainBusiness.directPayPageUnLoadCheck()},isInteger:function(e){return wx.j("6z1"),(0|e)===e},weicatPaysubmit:function(){var t=this;wx.j("zlE");try{e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-submit-click",desc:"预付页面-点击支付提交"})})),e.mainBusiness.showLoading("支付提交中..."),e.mainBusiness.requestSubmit({walletInfos:this.data.walletInfos,restAmount:this.data.restAmount,submitCallBack:function(e){wx.j("TL6"),s=e,t.setData({showSms:!0,showPhoneNo:e.showPhoneNo,sendPhone:e.sendPhone,payToken:e.tradeNo,sendPhoneAreaCode:e.sendPhoneAreaCode})}})}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p1",desc:"directpay-cashier-weicatPaysubmit-error",error:t})}))}},onSmsClose:function(){wx.j("7DN"),e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-close-sms",desc:"预付页面-点击关闭短息浮层按钮"})})),this.setData({showSms:!1})},onSelectWallet:function(){var t=this;wx.j("RJn");try{e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-wallet-click",desc:"预付页面-点击钱包",extend:t.data.walletInfos})}));var s=e.cwx.getCurrentPage();e.Util.clearPaymentTraceId(),this.data.walletInfos&&n.setAttr("walletInfos",this.data.walletInfos),s.navigateTo({url:"/pages/paynew/paywallet/paywallet",callback:function(n){if(wx.j("5S2"),e.Business.sendUbtWrap((function(e){return e({type:"chain",key:"directpay-callback-from-wallet",desc:"预付页面-从钱包页返回预付页面",extend:n})})),"usingWallet"===n.type){var s=n.selectAmount,i=n.walletInfos,r=e.payUtils.floatCount(t.data.payData.disp_Amount,s,"-");t.setData({walletSelectAmount:s,walletInfos:i,restAmount:Number(r).toFixed(2)})}else t.setData({walletSelectAmount:null,walletInfos:null,restAmount:t.data.payData.disp_Amount})}})}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p1",desc:"directpay-cashier-onSelectWallet-error",error:t})}))}},onSmsSubmitpay:function(t){var n=this;wx.j("qWf");try{e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-sms-submit-click",desc:"预付页面-点击短信浮层提交按钮",extend:t})}));var i={vChainToken:s.vChainToken,riskAndPwdInfos:[{riskVerifyToken:t.detail.riskVerifyToken,verifyCodeType:t.detail.verifyCodeType,verifyRequestId:t.detail.verifyRequestId}]};e.mainBusiness.requestSubmit({isSmsSubmit:!0,paymentTraceId:s.paymentTraceId,walletInfos:this.data.walletInfos,restAmount:this.data.restAmount,riskParam:i,smsSubmitCallBack:function(){wx.j("Hh3"),n.setData({showSms:!1})}})}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p1",desc:"directpay-onSmsSubmitpay-error",error:t})}))}},onTapDetail:function(){wx.j("d9r"),this.setData({showDetail:!0}),e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-detail-click",desc:"预付页面-点击详情按钮"})}))},onDetailClose:function(){wx.j("dYq"),this.setData({showDetail:!1}),e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-close-detail-click",desc:"预付页面-点击关闭详情按钮"})}))}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/release/directpay/index.js'});require("pages/paynew/component/release/directpay/index.js");;__wxRoute = "pages/paynew/component/release/orderDetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/release/orderDetail/index.js";define("pages/paynew/component/release/orderDetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../payMidstage"),t=e.Business.sendUbtWrap;Component({properties:{orderSummary:Object,res102:Object,deductionAmount:0},data:{KOrderDetail:{},KOrderTips:{},order:{},titleType:null,customTitle:[],displayAmount:0,deductionText:""},lifetimes:{created:function(){},attached:function(){t((function(e){return e({key:"orderDetail-onLoad",desc:"订单详情页-加载",isPageHook:!0})}));var o=this.properties.orderSummary.KOrderTips,i=this.properties.orderSummary.KOrderDetail,d=r(this.properties.res102.orderInfo.payOrderInfo).order,n=this.properties.deductionAmount&&Number(this.properties.deductionAmount)||0,s=d.orderAmount&&Number(d.orderAmount)||0,a=n?e.payUtils.floatCount(s,n,"-"):s;console.log("orderSummary",this.properties.orderSummary);var u=d.displayTitle,c=void 0===u?{}:u,l=c=r(c),p=l.titleType,m=l.customTitle,y=void 0===m?[]:m;this.setData({KOrderDetail:i,KOrderTips:o,order:d,titleType:p,customTitle:y,displayAmount:a.toFixed(2),deductionText:n?"已减".concat(n,"元"):""})},detached:function(){t((function(e){return e({key:"orderDetail-unLoad",desc:"退出订单详情页",isPageHook:!0})}))}},methods:{onClose:function(e){wx.j("sZd"),t((function(t){return t({isClick:!0,key:"order-detail-on-close",desc:"关闭订单详情页",extend:{id:e.target.id}})})),/openBox|backModel|upClose/.test(e.target.id)&&this.triggerEvent("detailclose")}}});var r=function(e){if(wx.j("jTe"),console.log({data:e},"parseData"),!e||!o(e))return e;try{return JSON.parse(e)}catch(e){console.log(e)}},o=function(e){return wx.j("y6Q"),"[object string]"===Object.prototype.toString.call(e).toLowerCase()};
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/release/orderDetail/index.js'});require("pages/paynew/component/release/orderDetail/index.js");;__wxRoute = "pages/paynew/component/stable/directpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/stable/directpay/index.js";define("pages/paynew/component/stable/directpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../payMidstage"),t=e.paymentStore.PayWayStore(),n=e.paymentStore.PayParamsStore(),s={},i={};Component({properties:{options:{}},data:{nopayment:!1,payData:{},weiChatPay:!1,isCreditFullPay:!1,isCftAccount:!1,walletShowInfo:null,walletSelectAmount:null,walletInfos:null,restAmount:"0.00",showSms:!1,showPhoneNo:"",sendPhone:"",sendPhoneAreaCode:"",payToken:"",navbarData:{title:"安全收银台",customBack:!0,showBack:!0},showDetail:!1,orderSummary:{},res102:{},creditDeductionShowInfo:null,creditDeductionInfo:null,isCreditDeductionEffective:!1,deductionAmount:"0.00"},lifetimes:{created:function(){this.onLoad=this.onLoad.bind(this),this.dealRes102=this.dealRes102.bind(this),this.onBack=this.onBack.bind(this),this.onUnload=this.onUnload.bind(this),this.isInteger=this.isInteger.bind(this),this.weicatPaysubmit=this.weicatPaysubmit.bind(this),this.onSmsClose=this.onSmsClose.bind(this),this.onSelectWallet=this.onSelectWallet.bind(this),this.onSmsSubmitpay=this.onSmsSubmitpay.bind(this),this.onTapDetail=this.onTapDetail.bind(this),this.onDetailClose=this.onDetailClose.bind(this),this.initObserver=this.initObserver.bind(this),this.removeObserver=this.removeObserver.bind(this)},attached:function(){this.onLoad(this.properties.options)},detached:function(){this.onUnload()}},methods:{onBack:function(){wx.j("lLu"),e.Business.sendUbtWrap((function(e){return e({key:"directpay-on-back",desc:"预付页面-点击左上角回退",isClick:!0})})),wx.navigateBack()},onLoad:function(t){try{var n=this;t.isUsingWallet||e.Business.sendUbtWrap((function(e){return e({type:"chain",key:"directpay-pay-start",desc:"H5直连支付",extend:t,globalData:{payNewVersion:"1.0.1"}})})),e.Business.reportTraceLog({payToken:t.tradeNo||t.payToken,isDirect:!t.isUsingWallet}),e.Business.sendUbtWrap((function(n){wx.j("tGf");var s=e.cwx.canIUse("customNavbar"),i=getCurrentPages().length,r=i>=10;n({type:"chain",key:"directpay-onLoad",desc:"预付页面加载",isPageHook:!0,extend:{options:t,currentPageLength:i},globalDataNoPrefix:{env_osVersion:r?"overMaxPageLength":""}}),s||n({type:"info",key:"canNotUseCustomNavbar",desc:"不支持自定义导航栏"}),r&&n({type:"warning",level:"p2",key:"overMaxPageLength",desc:"当前页面堆栈大于等于限制",reportError:!1,extend:i})})),(0,e.openPaying)(),e.cwx.payment.traceNoW=1,e.cwx.payment.sendUbtTrace||(e.cwx.payment.sendUbtTrace=e.Business.sendUbtTrace);var s={};if(""==t||!t||e._.isEmpty(t))return e.cwx.showModal({title:"提示",content:"系统异常，请重新提交订单(10000-0)",showCancel:!1,success:function(){wx.j("fsh"),wx.navigateBack({delta:1})}}),void e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"param-check-error",level:"p1",desc:"预付页面参数校验失败（option为空）",extend:t})}));t.tradeNo&&(t.payToken=t.tradeNo),t.payToken||e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"param-check-error",level:"p1",desc:"预付页面参数校验失败（payToken为空）",extend:t})})),this.setData({payToken:t.payToken}),s.serverData=t,s.data=t||{},t.isUsingWallet?(e.Business.sendUbtWrap((function(e){return e({key:"directpay-from-sdk",desc:"预付页面加载-sdk跳转预付页面"})})),this.dealRes102({scene:"sdkToPage"})):(e.Business.sendUbtWrap((function(e){return e({key:"directpay-start-init",desc:"预付页面加载-开始初始化"})})),e.mainBusiness.init(s,!0,(function(){return n.dealRes102.call(n,{scene:"h5Init"})}))),this.initObserver()}catch(n){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p1",desc:"directpay-onload-catch-error",extend:t,error:n})}))}},initObserver:function(){wx.j("g5S");try{var t=this;Object.keys(i).length&&e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"observer-not-clear",desc:"directpay页面上次监听事件未移除",extend:{keys:Object.keys(i),observerRemoveFunMap:i},reportError:!1})})),t.removeObserver(),i["weixin-pay-directpay-refresh"]=e.payUtils.addObserver("weixin-pay-directpay-refresh",(function(n){wx.j("fGp"),e.Business.sendUbtWrap((function(e){return e({key:"directpay_refresh_event",desc:"".concat("weixin-pay-directpay-refresh","事件触发"),extend:{value:n}})}));var s=n&&"POINT_NOT_ENOUGH"===n.scene,i=n&&"WALLET_NOT_ENOUGH"===n.scene;(s||i)&&t.dealRes102.call(t,{scene:s?"pointNotEnough":"walletNotEnough"})}))}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"directpay-initObserver-error",error:t})}))}},removeObserver:function(){wx.j("CDI");try{e.Business.sendUbtWrap((function(e){return e({key:"directpay_start_remove_event",desc:"directpay页面开始移除事件",extend:{keys:Object.keys(i),observerRemoveFunMap:i}})})),Object.keys(i).forEach((function(e){wx.j("cuE"),i[e]&&i[e]()})),i={}}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"directpay-removeObserver-error",error:t})}))}},dealRes102:function(){var s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("3nD");try{e.Business.sendUbtWrap((function(e){return e({key:"directpay-dealRes102",desc:"预付页面-开始处理102数据",extend:{option:s}})}));var i=s&&s.scene||"",r=i&&"pointNotEnough"===i,a=e.prePayStore.getData("orderDetail")||{},o=e.Business.getOrderInfos(),c=a.needAmount,d=a.hasPrePayThirdPartyPayWay,u=a.isCreditFullPay,l=a.walletShowInfo;o.disp_Amount=c;var y={nopayment:!1,payData:o,weiChatPay:!1,isCreditFullPay:!1,walletShowInfo:l||null,walletSelectAmount:null,walletInfos:null,showSms:!1,showPhoneNo:"",sendPhone:"",sendPhoneAreaCode:"",showDetail:!1,restAmount:c,creditDeductionShowInfo:a.creditDeductionShowInfo,creditDeductionInfo:a.creditDeductionInfo,isCreditDeductionEffective:a.isCreditDeductionEffective,deductionAmount:a.deductionAmount,orderSummary:n.getAttr("orderSummary")||{},res102:t.get(),isCftAccount:a.isCftAccount};d?u?y.isCreditFullPay=!0:y.weiChatPay=!0:y.nopayment=!0,this.setData(y),e.Business.sendUbtWrap((function(e){wx.j("0Pp");var t={isCreditFullPay:y.isCreditFullPay,weiChatPay:y.weiChatPay,isCreditDeductionScene:a.isCreditDeductionScene,payOrderData:a};y.nopayment?e({key:"cashierShowErrorPage",desc:"收银台展示失败页面",extend:t}):"h5Init"===i||"sdkToPage"===i?(e({type:"chain",key:"cashierShowDone",desc:"收银台展示成功".concat(y.isCreditFullPay?"-积分全额支付":y.isCreditDeductionEffective?"-带积分":""),extend:t}),a.isCreditDeductionScene&&e({type:"info",key:"cashierShowDoneWithCreditDeduction",desc:"收银台展示成功(带积分)".concat(y.isCreditFullPay?"-积分全额支付":"")})):e("pointNotEnough"===i?{key:"cashierRefreshDone",desc:"收银台刷新成功-积分不足场景",extend:t}:"walletNotEnough"===i?{key:"cashierRefreshDone",desc:"收银台刷新成功-钱包不足场景",extend:t}:{type:"warning",key:"cashierShowAbnormal",desc:"收银台展示异常",extend:t})})),r||e.payUtils.showCreditDeductionTip(a.creditDeductionStatus,a.creditDeductionShowInfo,"empty"===a.creditDeductionStatus)}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p1",desc:"directpay-dealRes102-catch-error",error:t})}))}},onTapCreditInfo:function(){var t=this;wx.j("sCU");try{e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-credit-detail-click",desc:"预付页面-点击积分抵扣规则详情按钮"})}));var n=this.data.creditDeductionShowInfo&&this.data.creditDeductionShowInfo.tipUrl;n?e.payUtils.openWebview({url:n,needLogin:!0,isNavigate:!0,pageTitle:{title:"安全收银台"}}):e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"directpay-onTapCreditInfo-error",error:new Error("No tipUrl"),extend:t.data.creditDeductionShowInfo})}))}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p2",desc:"directpay-onTapCreditInfo-error",error:t})}))}},onUnload:function(){e.cwx.hideToast(),e.cwx.hideLoading(),this.removeObserver(),e.Business.clearTraceCount(!1),e.Business.sendUbtWrap((function(e){return e({type:"chain",key:"directpay-unLoad",desc:"预付页面卸载",isPageHook:!0})})),e.mainBusiness.directPayPageUnLoadCheck()},isInteger:function(e){return wx.j("ROk"),(0|e)===e},weicatPaysubmit:function(){var t=this;wx.j("L4R");try{e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-submit-click",desc:"预付页面-点击支付提交"})})),e.mainBusiness.showLoading("支付提交中..."),e.mainBusiness.requestSubmit({walletInfos:this.data.walletInfos,restAmount:this.data.restAmount,submitCallBack:function(e){wx.j("eh7"),s=e,t.setData({showSms:!0,showPhoneNo:e.showPhoneNo,sendPhone:e.sendPhone,payToken:e.tradeNo,sendPhoneAreaCode:e.sendPhoneAreaCode})}})}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p1",desc:"directpay-cashier-weicatPaysubmit-error",error:t})}))}},onSmsClose:function(){wx.j("ZpW"),e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-close-sms",desc:"预付页面-点击关闭短息浮层按钮"})})),this.setData({showSms:!1})},onSelectWallet:function(){var t=this;wx.j("Ued");try{e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-wallet-click",desc:"预付页面-点击钱包",extend:t.data.walletInfos})}));var s=e.cwx.getCurrentPage();e.Util.clearPaymentTraceId(),this.data.walletInfos&&n.setAttr("walletInfos",this.data.walletInfos),s.navigateTo({url:"/pages/paynew/paywallet/paywallet",callback:function(n){if(wx.j("p0y"),e.Business.sendUbtWrap((function(e){return e({type:"chain",key:"directpay-callback-from-wallet",desc:"预付页面-从钱包页返回预付页面",extend:n})})),"usingWallet"===n.type){var s=n.selectAmount,i=n.walletInfos,r=e.payUtils.floatCount(t.data.payData.disp_Amount,s,"-");t.setData({walletSelectAmount:s,walletInfos:i,restAmount:Number(r).toFixed(2)})}else t.setData({walletSelectAmount:null,walletInfos:null,restAmount:t.data.payData.disp_Amount})}})}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p1",desc:"directpay-cashier-onSelectWallet-error",error:t})}))}},onSmsSubmitpay:function(t){var n=this;wx.j("0SK");try{e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-sms-submit-click",desc:"预付页面-点击短信浮层提交按钮",extend:t})}));var i={vChainToken:s.vChainToken,riskAndPwdInfos:[{riskVerifyToken:t.detail.riskVerifyToken,verifyCodeType:t.detail.verifyCodeType,verifyRequestId:t.detail.verifyRequestId}]};e.mainBusiness.requestSubmit({isSmsSubmit:!0,paymentTraceId:s.paymentTraceId,walletInfos:this.data.walletInfos,restAmount:this.data.restAmount,riskParam:i,smsSubmitCallBack:function(){wx.j("aYH"),n.setData({showSms:!1})}})}catch(t){e.Business.sendUbtWrap((function(e){return e({type:"warning",key:"catch-error",level:"p1",desc:"directpay-onSmsSubmitpay-error",error:t})}))}},onTapDetail:function(){wx.j("5qf"),this.setData({showDetail:!0}),e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-detail-click",desc:"预付页面-点击详情按钮"})}))},onDetailClose:function(){wx.j("4DR"),this.setData({showDetail:!1}),e.Business.sendUbtWrap((function(e){return e({isClick:!0,key:"directpay-close-detail-click",desc:"预付页面-点击关闭详情按钮"})}))}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/stable/directpay/index.js'});require("pages/paynew/component/stable/directpay/index.js");;__wxRoute = "pages/paynew/component/stable/orderDetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/stable/orderDetail/index.js";define("pages/paynew/component/stable/orderDetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../payMidstage"),t=e.Business.sendUbtWrap;Component({properties:{orderSummary:Object,res102:Object,deductionAmount:0},data:{KOrderDetail:{},KOrderTips:{},order:{},titleType:null,customTitle:[],displayAmount:0,deductionText:""},lifetimes:{created:function(){},attached:function(){t((function(e){return e({key:"orderDetail-onLoad",desc:"订单详情页-加载",isPageHook:!0})}));var o=this.properties.orderSummary.KOrderTips,i=this.properties.orderSummary.KOrderDetail,d=r(this.properties.res102.orderInfo.payOrderInfo).order,n=this.properties.deductionAmount&&Number(this.properties.deductionAmount)||0,s=d.orderAmount&&Number(d.orderAmount)||0,a=n?e.payUtils.floatCount(s,n,"-"):s;console.log("orderSummary",this.properties.orderSummary);var u=d.displayTitle,c=void 0===u?{}:u,l=c=r(c),p=l.titleType,m=l.customTitle,y=void 0===m?[]:m;this.setData({KOrderDetail:i,KOrderTips:o,order:d,titleType:p,customTitle:y,displayAmount:a.toFixed(2),deductionText:n?"已减".concat(n,"元"):""})},detached:function(){t((function(e){return e({key:"orderDetail-unLoad",desc:"退出订单详情页",isPageHook:!0})}))}},methods:{onClose:function(e){wx.j("BLj"),t((function(t){return t({isClick:!0,key:"order-detail-on-close",desc:"关闭订单详情页",extend:{id:e.target.id}})})),/openBox|backModel|upClose/.test(e.target.id)&&this.triggerEvent("detailclose")}}});var r=function(e){if(wx.j("Bnx"),console.log({data:e},"parseData"),!e||!o(e))return e;try{return JSON.parse(e)}catch(e){console.log(e)}},o=function(e){return wx.j("Fmw"),"[object string]"===Object.prototype.toString.call(e).toLowerCase()};
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/stable/orderDetail/index.js'});require("pages/paynew/component/stable/orderDetail/index.js");;__wxRoute = "pages/paynew/directpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/directpay/index.js";define("pages/paynew/directpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../cwx/cwx.js"),a=require("../../thirdPlugin/paynew/common/utils.js");(0,r.CPage)(Object.assign({pageId:"10320674321",checkPerformance:!0,data:{currentVersion:"",options:{}},onLoad:function(r){var t=this;(0,a.getAbTestVersionAndTrace)(e(e({},r),{},{loadingText:"支付连接中..",traceKey:"directpay_onLoad",fullChainParams:{bus:"pre_payment",type:"H5",disable:r.isUsingWallet}})).then((function(e){var a=e.value;wx.j("O5L"),t.setData({currentVersion:a,options:r})}))}},{}));
},{isPage:true,isComponent:true,currentFile:'pages/paynew/directpay/index.js'});require("pages/paynew/directpay/index.js");$gwx38_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_3 || [];
function gz$gwx38_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_3_1
}
function gz$gwx38_XC_3_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_3_2)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_3_2
__WXML_GLOBAL__.ops_cached.$gwx38_XC_3_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_3_2);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_3_2
}
function gz$gwx38_XC_3_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_3_3)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_3_3
__WXML_GLOBAL__.ops_cached.$gwx38_XC_3_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'currentVersion']],[1,'ab_stable']])
Z([[7],[3,'options']])
Z([[2,'==='],[[7],[3,'currentVersion']],[1,'ab_release']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_3_3);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_3_3
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_3=true;
var x=['./pages/paynew/component/release/holdpayDetail/index.wxml','./pages/paynew/component/stable/holdpayDetail/index.wxml','./pages/paynew/holdpayDetail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx38_XC_3_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx38_XC_3_3()
var oTD=_v()
_(r,oTD)
if(_oz(z,0,e,s,gg)){oTD.wxVkey=1
var xUD=_n('stable-holdpay-detail')
_rz(z,xUD,'options',1,e,s,gg)
_(oTD,xUD)
}
else if(_oz(z,2,e,s,gg)){oTD.wxVkey=2
var oVD=_n('release-holdpay-detail')
_rz(z,oVD,'options',3,e,s,gg)
_(oTD,oVD)
}
else{oTD.wxVkey=3
}
oTD.wxXCkey=1
oTD.wxXCkey=3
oTD.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/release/holdpayDetail/index.wxml'] = [$gwx38_XC_3, './pages/paynew/component/release/holdpayDetail/index.wxml'];else __wxAppCode__['pages/paynew/component/release/holdpayDetail/index.wxml'] = $gwx38_XC_3( './pages/paynew/component/release/holdpayDetail/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/stable/holdpayDetail/index.wxml'] = [$gwx38_XC_3, './pages/paynew/component/stable/holdpayDetail/index.wxml'];else __wxAppCode__['pages/paynew/component/stable/holdpayDetail/index.wxml'] = $gwx38_XC_3( './pages/paynew/component/stable/holdpayDetail/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/holdpayDetail/index.wxml'] = [$gwx38_XC_3, './pages/paynew/holdpayDetail/index.wxml'];else __wxAppCode__['pages/paynew/holdpayDetail/index.wxml'] = $gwx38_XC_3( './pages/paynew/holdpayDetail/index.wxml' );
	;__wxRoute = "pages/paynew/component/release/holdpayDetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/release/holdpayDetail/index.js";define("pages/paynew/component/release/holdpayDetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../payMidstage"),n=i.payLib.queryHoldpayDetailModel,a="商家订单查询异常，请尝试到商家APP中查看订单信息";Component({properties:{options:{}},data:{},lifetimes:{created:function(){this.onLoad=this.onLoad.bind(this),this.getJumpUrl=this.getJumpUrl.bind(this),this.queryApi=this.queryApi.bind(this),this.jumpUrl=this.jumpUrl.bind(this),this.failAction=this.failAction.bind(this),this.sendUbt=this.sendUbt.bind(this)},attached:function(){this.onLoad(this.properties.options)},detached:function(){}},methods:{onLoad:function(e){if(this.sendUbt({type:"chain",chainName:"HoldDetailInit",a:"init",extend:e}),e.out_order_no)try{this.getJumpUrl(e)}catch(e){this.failAction({message:a})}else this.failAction({message:a})},getJumpUrl:function(i){var n=this;return t(e().mark((function t(){var s,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("fXT"),wx.showLoading({title:"提交中..."}),s={thirdPayTransId:i.out_order_no},e.next=5,n.queryApi(s);case 5:r=e.sent,wx.hideLoading(),r.head&&1e5==r.head.code&&r.merchantOrderDetailUrl?n.jumpUrl(r.merchantOrderDetailUrl):n.failAction({message:r.head?r.head.message:a});case 8:case"end":return e.stop()}}),t)})))()},queryApi:function(e){return wx.j("5aK"),new Promise((function(t){return n({data:e,h5plat:29,context:{cwx:i.cwx,env:i.__global.env,subEnv:"fat103"},success:function(e){wx.j("Zyu"),t(e)},fail:function(){wx.j("U0t"),t({})}}).excute()}))},jumpUrl:function(e){var t=this;wx.j("qp9"),this.sendUbt({type:"chain",chainName:"HoldDetailJump",a:"jumpUrl",extend:{url:e}}),/^http/.test(e)?i.cwx.component.cwebview({data:{url:encodeURIComponent(e)}}):wx.redirectTo({url:e,fail:function(){wx.j("ABB"),t.failAction({message:a})}})},failAction:function(e){wx.j("ZFY"),this.sendUbt({type:"chain",chainName:"HoldDetailFail",a:"jumpUrl",extend:e}),wx.showModal({content:e.message||a,confirmText:"确定",showCancel:!1,success:function(){wx.j("8h1"),wx.exitMiniProgram()}})},sendUbt:function(e){wx.j("iCM"),console.log(e),e.type=e.type||"info",i.Business.sendUbtTrace(e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/release/holdpayDetail/index.js'});require("pages/paynew/component/release/holdpayDetail/index.js");;__wxRoute = "pages/paynew/component/stable/holdpayDetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/stable/holdpayDetail/index.js";define("pages/paynew/component/stable/holdpayDetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../payMidstage"),n=i.payLib.queryHoldpayDetailModel,a="商家订单查询异常，请尝试到商家APP中查看订单信息";Component({properties:{options:{}},data:{},lifetimes:{created:function(){this.onLoad=this.onLoad.bind(this),this.getJumpUrl=this.getJumpUrl.bind(this),this.queryApi=this.queryApi.bind(this),this.jumpUrl=this.jumpUrl.bind(this),this.failAction=this.failAction.bind(this),this.sendUbt=this.sendUbt.bind(this)},attached:function(){this.onLoad(this.properties.options)},detached:function(){}},methods:{onLoad:function(e){if(this.sendUbt({type:"chain",chainName:"HoldDetailInit",a:"init",extend:e}),e.out_order_no)try{this.getJumpUrl(e)}catch(e){this.failAction({message:a})}else this.failAction({message:a})},getJumpUrl:function(i){var n=this;return t(e().mark((function t(){var s,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("UEQ"),wx.showLoading({title:"提交中..."}),s={thirdPayTransId:i.out_order_no},e.next=5,n.queryApi(s);case 5:o=e.sent,wx.hideLoading(),o.head&&1e5==o.head.code&&o.merchantOrderDetailUrl?n.jumpUrl(o.merchantOrderDetailUrl):n.failAction({message:o.head?o.head.message:a});case 8:case"end":return e.stop()}}),t)})))()},queryApi:function(e){return wx.j("KvA"),new Promise((function(t){return n({data:e,h5plat:29,context:{cwx:i.cwx,env:i.__global.env,subEnv:"fat103"},success:function(e){wx.j("Zou"),t(e)},fail:function(){wx.j("t6f"),t({})}}).excute()}))},jumpUrl:function(e){var t=this;wx.j("Jpi"),this.sendUbt({type:"chain",chainName:"HoldDetailJump",a:"jumpUrl",extend:{url:e}}),/^http/.test(e)?i.cwx.component.cwebview({data:{url:encodeURIComponent(e)}}):wx.redirectTo({url:e,fail:function(){wx.j("LXB"),t.failAction({message:a})}})},failAction:function(e){wx.j("oez"),this.sendUbt({type:"chain",chainName:"HoldDetailFail",a:"jumpUrl",extend:e}),wx.showModal({content:e.message||a,confirmText:"确定",showCancel:!1,success:function(){wx.j("Tl1"),wx.exitMiniProgram()}})},sendUbt:function(e){wx.j("Vyt"),console.log(e),e.type=e.type||"info",i.Business.sendUbtTrace(e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/stable/holdpayDetail/index.js'});require("pages/paynew/component/stable/holdpayDetail/index.js");;__wxRoute = "pages/paynew/holdpayDetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/holdpayDetail/index.js";define("pages/paynew/holdpayDetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../cwx/cwx.js"),a=(e(require("../../../cwx/ext/global.js")),require("../../thirdPlugin/paynew/common/utils.js"));(0,t.CPage)({pageId:"10320674321",data:{currentVersion:"",options:{}},onLoad:function(e){var t=this;(0,a.getAbTestVersionAndTrace)(r(r({},e),{},{traceKey:"holdpayDetail_onLoad",loadingText:"连接中..",fullChainParams:{bus:"post_payment",type:"H5"}})).then((function(r){var a=r.value;wx.j("t8v"),t.setData({currentVersion:a,options:e})}))}});
},{isPage:true,isComponent:true,currentFile:'pages/paynew/holdpayDetail/index.js'});require("pages/paynew/holdpayDetail/index.js");$gwx38_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_4 || [];
function gz$gwx38_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
Z([3,'wallet-wrap'])
Z([[2,'=='],[[7],[3,'needAmount']],[1,0]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'selectAmount']],[1,0]],[[2,'<'],[[2,'-'],[[7],[3,'selectAmount']],[[7],[3,'orderAmount']]],[1,0]]])
Z([[7],[3,'showSms']])
Z([3,'onSmsClose'])
Z([3,'onSmsSubmitpay'])
Z([[7],[3,'payToken']])
Z([[7],[3,'sendPhone']])
Z([[7],[3,'sendPhoneAreaCode']])
Z([[7],[3,'showPhoneNo']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_4_1
}
function gz$gwx38_XC_4_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_4_2)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_4_2
__WXML_GLOBAL__.ops_cached.$gwx38_XC_4_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
Z([3,'wallet-wrap'])
Z([[2,'=='],[[7],[3,'needAmount']],[1,0]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'selectAmount']],[1,0]],[[2,'<'],[[2,'-'],[[7],[3,'selectAmount']],[[7],[3,'orderAmount']]],[1,0]]])
Z([[7],[3,'showSms']])
Z([3,'onSmsClose'])
Z([3,'onSmsSubmitpay'])
Z([[7],[3,'payToken']])
Z([[7],[3,'sendPhone']])
Z([[7],[3,'sendPhoneAreaCode']])
Z([[7],[3,'showPhoneNo']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_4_2);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_4_2
}
function gz$gwx38_XC_4_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_4_3)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_4_3
__WXML_GLOBAL__.ops_cached.$gwx38_XC_4_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'currentVersion']],[1,'ab_stable']])
Z([[2,'==='],[[7],[3,'currentVersion']],[1,'ab_release']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_4_3);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_4_3
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_4=true;
var x=['./pages/paynew/component/release/paywallet/paywallet.wxml','./pages/paynew/component/stable/paywallet/paywallet.wxml','./pages/paynew/paywallet/paywallet.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_4_1()
var hYD=_mz(z,'nav-bar',['bindback',0,'navbarData',1],[],e,s,gg)
_(r,hYD)
var oZD=_n('view')
_rz(z,oZD,'class',2,e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,3,e,s,gg)){c1D.wxVkey=1
}
var o2D=_v()
_(oZD,o2D)
if(_oz(z,4,e,s,gg)){o2D.wxVkey=1
}
c1D.wxXCkey=1
o2D.wxXCkey=1
_(r,oZD)
var cXD=_v()
_(r,cXD)
if(_oz(z,5,e,s,gg)){cXD.wxVkey=1
var l3D=_mz(z,'sms-comp',['bind:smsclose',6,'bind:submitpay',1,'payToken',2,'sendPhone',3,'sendPhoneAreaCode',4,'showPhoneNo',5],[],e,s,gg)
_(cXD,l3D)
}
cXD.wxXCkey=1
cXD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx38_XC_4_2()
var e6D=_mz(z,'nav-bar',['bindback',0,'navbarData',1],[],e,s,gg)
_(r,e6D)
var b7D=_n('view')
_rz(z,b7D,'class',2,e,s,gg)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,3,e,s,gg)){o8D.wxVkey=1
}
var x9D=_v()
_(b7D,x9D)
if(_oz(z,4,e,s,gg)){x9D.wxVkey=1
}
o8D.wxXCkey=1
x9D.wxXCkey=1
_(r,b7D)
var t5D=_v()
_(r,t5D)
if(_oz(z,5,e,s,gg)){t5D.wxVkey=1
var o0D=_mz(z,'sms-comp',['bind:smsclose',6,'bind:submitpay',1,'payToken',2,'sendPhone',3,'sendPhoneAreaCode',4,'showPhoneNo',5],[],e,s,gg)
_(t5D,o0D)
}
t5D.wxXCkey=1
t5D.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx38_XC_4_3()
var cBE=_v()
_(r,cBE)
if(_oz(z,0,e,s,gg)){cBE.wxVkey=1
var hCE=_n('stable-paywallet')
_(cBE,hCE)
}
else if(_oz(z,1,e,s,gg)){cBE.wxVkey=2
var oDE=_n('release-paywallet')
_(cBE,oDE)
}
else{cBE.wxVkey=3
}
cBE.wxXCkey=1
cBE.wxXCkey=3
cBE.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/release/paywallet/paywallet.wxml'] = [$gwx38_XC_4, './pages/paynew/component/release/paywallet/paywallet.wxml'];else __wxAppCode__['pages/paynew/component/release/paywallet/paywallet.wxml'] = $gwx38_XC_4( './pages/paynew/component/release/paywallet/paywallet.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/stable/paywallet/paywallet.wxml'] = [$gwx38_XC_4, './pages/paynew/component/stable/paywallet/paywallet.wxml'];else __wxAppCode__['pages/paynew/component/stable/paywallet/paywallet.wxml'] = $gwx38_XC_4( './pages/paynew/component/stable/paywallet/paywallet.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/paywallet/paywallet.wxml'] = [$gwx38_XC_4, './pages/paynew/paywallet/paywallet.wxml'];else __wxAppCode__['pages/paynew/paywallet/paywallet.wxml'] = $gwx38_XC_4( './pages/paynew/paywallet/paywallet.wxml' );
	;__wxRoute = "pages/paynew/component/release/paywallet/paywallet";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/release/paywallet/paywallet.js";define("pages/paynew/component/release/paywallet/paywallet.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),n=require("../payMidstage"),a=n.utilWallet.getWalletInfo,s=n.utilWallet.isSamePayways,r=n.Business.sendUbtWrap,i=n.paymentStore.PayWayStore(),o=n.paymentStore.PayParamsStore(),c={},l="",u={};Component({properties:{},data:{navbarData:{title:"钱包支付",customBack:!0,showBack:!0},walletWays:null,orderInfo:null,showWalletWays:null,selectAmount:0,needAmount:0,selectTips:[],walletTips:[],showSms:!1,showPhoneNo:"",sendPhone:"",sendPhoneAreaCode:"",payToken:""},lifetimes:{created:function(){this.onBack=this.onBack.bind(this),this.onLoad=this.onLoad.bind(this),this.computeShowPayWays=this.computeShowPayWays.bind(this),this.onWalletWayClick=this.onWalletWayClick.bind(this),this.getPaymentWalletInfos=this.getPaymentWalletInfos.bind(this),this.weicatPaysubmit=this.weicatPaysubmit.bind(this),this.backWithPayway=this.backWithPayway.bind(this),this.onSmsClose=this.onSmsClose.bind(this),this.onSmsSubmitpay=this.onSmsSubmitpay.bind(this),this.initObserver=this.initObserver.bind(this),this.removeObserver=this.removeObserver.bind(this),this.stackPayways=[],this.orderTips=null,this.checkPerformance=!0,this.preWalletInfo=null},attached:function(){this.onLoad(),this.initObserver()},detached:function(){this.removeObserver(),r((function(e){return e({type:"chain",key:"wallet-unLoad",desc:"钱包页面-卸载",isPageHook:!0})}))}},methods:{onBack:function(){var e=this;wx.j("IfS");try{var t=this.getPaymentWalletInfos(),a=s(this.preWalletInfo,t);r((function(n){return n({type:"chain",isClick:!0,key:"wallet-on-back",desc:"钱包页面-点击左上角回退",extend:{preWalletInfo:e.preWalletInfo,curWalletInfo:t,isSame:a}})})),a?wx.navigateBack():0==this.data.selectAmount?wx.showModal({title:"确认不使用携程钱包的金额",confirmText:"不使用",cancelText:"再想想",success:function(t){wx.j("68n"),t.confirm?(r((function(e){return e({isClick:!0,key:"wallet-on-back-confirm",desc:"钱包页面-回退挽留-不使用"})})),e.backWithPayway()):r((function(e){return e({isClick:!0,key:"wallet-on-back-cancel",desc:"钱包页面-回退挽留-再想想"})}))}}):wx.showModal({title:"您修改了使用选项",content:"请重新确认您使用的携程钱包金额",confirmText:"放弃修改",cancelText:"确定",success:function(e){wx.j("yXh"),e.confirm?(r((function(e){return e({isClick:!0,key:"wallet-on-back-confirm",desc:"钱包页面-回退挽留-放弃修改"})})),n.Util.clearPaymentTraceId(),wx.navigateBack()):r((function(e){return e({isClick:!0,key:"wallet-on-back-cancel",desc:"钱包页面-回退挽留-确定"})}))}})}catch(e){r((function(t){return t({type:"warning",key:"wallet-on-back-error",level:"p2",desc:"钱包页面-回退挽留报错",error:e})}))}},onLoad:function(){try{var e=i.get();r((function(e){return e({type:"chain",key:"wallet-onLoad",desc:"钱包页面-加载",isPageHook:!0})}));var s=e.orderInfo,c=e.displayInfo,u=a(e)||[],d=n.prePayStore.getData("orderDetail")||{},y=u.filter((function(e){return"WelfareCredit"!==e.brandId})).map((function(e){return t(t({},e),{},{canUseAmount:Math.min(e.limitAmount||1/0,e.availableAmount),usingAmount:0,isUsing:!1})})),h=c.tips;this.orderTips=h;var f=h.filter((function(e){return 10==e.key})),m=h.filter((function(e){return/^(11|12)$/.test(e.key)})).map((function(e){return t({},e)})),w=h.find((function(e){return 11==e.key}));l=w&&w.value;var k=o.getAttr("payToken"),p=d.needAmount;this.setData({walletWays:u,showWalletWays:y,orderInfo:s,orderAmount:p,needAmount:p,selectTips:f,walletTips:m,payToken:k,showSms:!1,showPhoneNo:"",sendPhone:"",sendPhoneAreaCode:"",selectAmount:0});var b=o.getAttr("walletInfos");b?(this.preWalletInfo=b,this.stackPayways=b.map((function(e){return wx.j("ycu"),y.find((function(t){return t.brandId==e.brandId}))})),this.computeShowPayWays(),o.setAttr("walletInfos",null)):(this.preWalletInfo=null,this.stackPayways=[])}catch(e){r((function(t){return t({type:"warning",key:"catch-error",level:"p1",desc:"钱包页面-加载报错",error:e})}))}},initObserver:function(){wx.j("bQd");try{Object.keys(u).length&&n.Business.sendUbtWrap((function(e){return e({type:"warning",key:"observer-not-clear",desc:"wallet页面上次监听事件未移除",extend:{keys:Object.keys(u),observerRemoveFunMap:u},reportError:!1})})),this.removeObserver()}catch(e){n.Business.sendUbtWrap((function(t){return t({type:"warning",key:"catch-error",level:"p2",desc:"paywallet-initObserver-error",error:e})}))}},removeObserver:function(){wx.j("Rpz");try{n.Business.sendUbtWrap((function(e){return e({key:"wallet_start_remove_event",desc:"wallet页面开始移除事件",extend:{keys:Object.keys(u),observerRemoveFunMap:u}})})),Object.keys(u).forEach((function(e){wx.j("Oo2"),u[e]&&u[e]()})),u={}}catch(e){n.Business.sendUbtWrap((function(t){return t({type:"warning",key:"catch-error",level:"p2",desc:"paywallet-removeObserver-error",error:e})}))}},computeShowPayWays:function(){var t=this;if(wx.j("j0A"),!this.data.walletWays)return null;var n=this.data.orderAmount||0,a=0;this.data.showWalletWays.forEach((function(e){wx.j("PL2"),e.usingAmount=0,e.isUsing=!1}));var s,r=e(this.stackPayways);try{var i=function(){var e=s.value,r=0;e.canUseAmount>n-a?(r=Number(n-a).toFixed(2),a=n):(r=Number(e.canUseAmount).toFixed(2),a=Number(a)+Number(r));var i=t.data.showWalletWays.find((function(t){return t.brandId==e.brandId}));if(i.usingAmount=r,i.isUsing=!0,e.usingAmount=r,a>=n)return 1};for(r.s();!(s=r.n()).done&&!i(););}catch(e){r.e(e)}finally{r.f()}this.data.walletTips.find((function(e){return"11"==e.key})).value=l.replace("{0}",a),this.setData({showWalletWays:this.data.showWalletWays,selectAmount:Number(a).toFixed(2),needAmount:Number(n-a).toFixed(2),walletTips:this.data.walletTips})},onWalletWayClick:function(e){wx.j("DCT");try{var n=e.currentTarget.dataset.item;if(r((function(e){return e({isClick:!0,key:"wallet-select-wallet",desc:"钱包页面-点击一个余额选项"})})),"1"!=n.status)return;if(this.stackPayways.find((function(e){return e.brandId==n.brandId})))this.stackPayways=this.stackPayways.filter((function(e){return e.brandId!=n.brandId}));else{if(this.data.needAmount<=0)return;this.stackPayways.push(t({},n))}this.computeShowPayWays()}catch(t){r((function(n){return n({type:"warning",key:"catch-error",level:"p1",desc:"钱包页面-点击一个余额选项报错",extend:e,error:t})}))}},getPaymentWalletInfos:function(){return wx.j("IQ0"),this.stackPayways.map((function(e){return{payAmount:e.usingAmount,routerInfo:{routerWayId:e.routerWayId,paymentWayToken:e.paymentWayToken},brandId:e.brandId,ticketType:e.type}}))},weicatPaysubmit:function(){var e=this;wx.j("TZS");try{if(r((function(t){return t({isClick:!0,key:"wallet-submit-click",desc:"钱包页面-点击支付提交按钮",extend:{needAmount:e.data.needAmount,selectAmount:e.data.selectAmount}})})),0==this.data.selectAmount)return;0==this.data.needAmount?(r((function(e){return e({key:"wallet-submit-start",desc:"钱包页面-全额支付提交"})})),n.mainBusiness.requestSubmit({walletInfos:this.getPaymentWalletInfos(),restAmount:0,submitCallBack:function(t){if(wx.j("aQE"),c=t,66==t.head.code){r((function(e){return e({key:"wallet-start-risk-check",desc:"钱包页面-开始风控校验"})}));var a=t.riskAndPwdInfos;a.find((function(e){return 1==e.verifyCodeType}))?e.setData({showSms:!0,showPhoneNo:t.showPhoneNo,sendPhone:t.sendPhone,payToken:t.tradeNo||e.data.payToken,sendPhoneAreaCode:t.sendPhoneAreaCode}):(n.cwx.showToast({title:"暂时无法使用钱包支付",icon:"none"}),r((function(e){return e({type:"warning",key:"wallet-risk-check-error",level:"p2",desc:"钱包页面-风控校验失败",extend:a})})),setTimeout((function(){wx.j("OXy"),n.cwx.navigateBack()}),2e3))}else r((function(e){return e({type:"warning",key:"wallet-risk-check-fail",level:"p2",desc:"钱包页面-风控校验异常"})})),wx.showToast({title:t.head.message||"系统异常，请稍后再试",icon:"error"})}})):this.backWithPayway()}catch(e){r((function(t){return t({type:"warning",key:"catch-error",level:"p1",desc:"钱包页面-支付提交报错",error:e})}))}},backWithPayway:function(){wx.j("gOb");var e=n.cwx.getCurrentPage();n.Util.clearPaymentTraceId(),r((function(e){return e({key:"wallet-backWithPayway",desc:"钱包页面-带钱包选项返回支付首页"})})),e.navigateBack({type:"usingWallet",selectAmount:Number(this.data.selectAmount)>0?this.data.selectAmount:0,walletInfos:this.getPaymentWalletInfos()})},onSmsClose:function(){wx.j("cWI"),this.setData({showSms:!1}),r((function(e){return e({isClick:!0,key:"wallet-close-sms",desc:"钱包页面-点击关闭短息浮层按钮"})}))},onSmsSubmitpay:function(e){var t=this;wx.j("yRy"),r((function(t){return t({isClick:!0,key:"wallet-sms-submit-click",desc:"钱包页面-点击短信浮层提交按钮",extend:e})}));var a={vChainToken:c.vChainToken,riskAndPwdInfos:[{riskVerifyToken:e.detail.riskVerifyToken,verifyCodeType:e.detail.verifyCodeType,verifyRequestId:e.detail.verifyRequestId}]};n.mainBusiness.requestSubmit({isSmsSubmit:!0,paymentTraceId:c.paymentTraceId,walletInfos:this.getPaymentWalletInfos(),restAmount:0,riskParam:a,smsSubmitCallBack:function(){wx.j("Hvh"),t.setData({showSms:!1})}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/release/paywallet/paywallet.js'});require("pages/paynew/component/release/paywallet/paywallet.js");;__wxRoute = "pages/paynew/component/stable/paywallet/paywallet";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/stable/paywallet/paywallet.js";define("pages/paynew/component/stable/paywallet/paywallet.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),n=require("../payMidstage"),a=n.utilWallet.getWalletInfo,s=n.utilWallet.isSamePayways,r=n.Business.sendUbtWrap,i=n.paymentStore.PayWayStore(),o=n.paymentStore.PayParamsStore(),c={},l="",u={};Component({properties:{},data:{navbarData:{title:"钱包支付",customBack:!0,showBack:!0},walletWays:null,orderInfo:null,showWalletWays:null,selectAmount:0,needAmount:0,selectTips:[],walletTips:[],showSms:!1,showPhoneNo:"",sendPhone:"",sendPhoneAreaCode:"",payToken:""},lifetimes:{created:function(){this.onBack=this.onBack.bind(this),this.onLoad=this.onLoad.bind(this),this.computeShowPayWays=this.computeShowPayWays.bind(this),this.onWalletWayClick=this.onWalletWayClick.bind(this),this.getPaymentWalletInfos=this.getPaymentWalletInfos.bind(this),this.weicatPaysubmit=this.weicatPaysubmit.bind(this),this.backWithPayway=this.backWithPayway.bind(this),this.onSmsClose=this.onSmsClose.bind(this),this.onSmsSubmitpay=this.onSmsSubmitpay.bind(this),this.initObserver=this.initObserver.bind(this),this.removeObserver=this.removeObserver.bind(this),this.stackPayways=[],this.orderTips=null,this.checkPerformance=!0,this.preWalletInfo=null},attached:function(){this.onLoad(),this.initObserver()},detached:function(){this.removeObserver(),r((function(e){return e({type:"chain",key:"wallet-unLoad",desc:"钱包页面-卸载",isPageHook:!0})}))}},methods:{onBack:function(){var e=this;wx.j("LHb");try{var t=this.getPaymentWalletInfos(),a=s(this.preWalletInfo,t);r((function(n){return n({type:"chain",isClick:!0,key:"wallet-on-back",desc:"钱包页面-点击左上角回退",extend:{preWalletInfo:e.preWalletInfo,curWalletInfo:t,isSame:a}})})),a?wx.navigateBack():0==this.data.selectAmount?wx.showModal({title:"确认不使用携程钱包的金额",confirmText:"不使用",cancelText:"再想想",success:function(t){wx.j("K2c"),t.confirm?(r((function(e){return e({isClick:!0,key:"wallet-on-back-confirm",desc:"钱包页面-回退挽留-不使用"})})),e.backWithPayway()):r((function(e){return e({isClick:!0,key:"wallet-on-back-cancel",desc:"钱包页面-回退挽留-再想想"})}))}}):wx.showModal({title:"您修改了使用选项",content:"请重新确认您使用的携程钱包金额",confirmText:"放弃修改",cancelText:"确定",success:function(e){wx.j("A6f"),e.confirm?(r((function(e){return e({isClick:!0,key:"wallet-on-back-confirm",desc:"钱包页面-回退挽留-放弃修改"})})),n.Util.clearPaymentTraceId(),wx.navigateBack()):r((function(e){return e({isClick:!0,key:"wallet-on-back-cancel",desc:"钱包页面-回退挽留-确定"})}))}})}catch(e){r((function(t){return t({type:"warning",key:"wallet-on-back-error",level:"p2",desc:"钱包页面-回退挽留报错",error:e})}))}},onLoad:function(){try{var e=i.get();r((function(e){return e({type:"chain",key:"wallet-onLoad",desc:"钱包页面-加载",isPageHook:!0})}));var s=e.orderInfo,c=e.displayInfo,u=a(e)||[],d=n.prePayStore.getData("orderDetail")||{},y=u.filter((function(e){return"WelfareCredit"!==e.brandId})).map((function(e){return t(t({},e),{},{canUseAmount:Math.min(e.limitAmount||1/0,e.availableAmount),usingAmount:0,isUsing:!1})})),h=c.tips;this.orderTips=h;var f=h.filter((function(e){return 10==e.key})),m=h.filter((function(e){return/^(11|12)$/.test(e.key)})).map((function(e){return t({},e)})),w=h.find((function(e){return 11==e.key}));l=w&&w.value;var k=o.getAttr("payToken"),p=d.needAmount;this.setData({walletWays:u,showWalletWays:y,orderInfo:s,orderAmount:p,needAmount:p,selectTips:f,walletTips:m,payToken:k,showSms:!1,showPhoneNo:"",sendPhone:"",sendPhoneAreaCode:"",selectAmount:0});var b=o.getAttr("walletInfos");b?(this.preWalletInfo=b,this.stackPayways=b.map((function(e){return wx.j("tny"),y.find((function(t){return t.brandId==e.brandId}))})),this.computeShowPayWays(),o.setAttr("walletInfos",null)):(this.preWalletInfo=null,this.stackPayways=[])}catch(e){r((function(t){return t({type:"warning",key:"catch-error",level:"p1",desc:"钱包页面-加载报错",error:e})}))}},initObserver:function(){wx.j("pjY");try{Object.keys(u).length&&n.Business.sendUbtWrap((function(e){return e({type:"warning",key:"observer-not-clear",desc:"wallet页面上次监听事件未移除",extend:{keys:Object.keys(u),observerRemoveFunMap:u},reportError:!1})})),this.removeObserver()}catch(e){n.Business.sendUbtWrap((function(t){return t({type:"warning",key:"catch-error",level:"p2",desc:"paywallet-initObserver-error",error:e})}))}},removeObserver:function(){wx.j("yiB");try{n.Business.sendUbtWrap((function(e){return e({key:"wallet_start_remove_event",desc:"wallet页面开始移除事件",extend:{keys:Object.keys(u),observerRemoveFunMap:u}})})),Object.keys(u).forEach((function(e){wx.j("50J"),u[e]&&u[e]()})),u={}}catch(e){n.Business.sendUbtWrap((function(t){return t({type:"warning",key:"catch-error",level:"p2",desc:"paywallet-removeObserver-error",error:e})}))}},computeShowPayWays:function(){var t=this;if(wx.j("o7K"),!this.data.walletWays)return null;var n=this.data.orderAmount||0,a=0;this.data.showWalletWays.forEach((function(e){wx.j("pZ7"),e.usingAmount=0,e.isUsing=!1}));var s,r=e(this.stackPayways);try{var i=function(){var e=s.value,r=0;e.canUseAmount>n-a?(r=Number(n-a).toFixed(2),a=n):(r=Number(e.canUseAmount).toFixed(2),a=Number(a)+Number(r));var i=t.data.showWalletWays.find((function(t){return t.brandId==e.brandId}));if(i.usingAmount=r,i.isUsing=!0,e.usingAmount=r,a>=n)return 1};for(r.s();!(s=r.n()).done&&!i(););}catch(e){r.e(e)}finally{r.f()}this.data.walletTips.find((function(e){return"11"==e.key})).value=l.replace("{0}",a),this.setData({showWalletWays:this.data.showWalletWays,selectAmount:Number(a).toFixed(2),needAmount:Number(n-a).toFixed(2),walletTips:this.data.walletTips})},onWalletWayClick:function(e){wx.j("x9F");try{var n=e.currentTarget.dataset.item;if(r((function(e){return e({isClick:!0,key:"wallet-select-wallet",desc:"钱包页面-点击一个余额选项"})})),"1"!=n.status)return;if(this.stackPayways.find((function(e){return e.brandId==n.brandId})))this.stackPayways=this.stackPayways.filter((function(e){return e.brandId!=n.brandId}));else{if(this.data.needAmount<=0)return;this.stackPayways.push(t({},n))}this.computeShowPayWays()}catch(t){r((function(n){return n({type:"warning",key:"catch-error",level:"p1",desc:"钱包页面-点击一个余额选项报错",extend:e,error:t})}))}},getPaymentWalletInfos:function(){return wx.j("WX0"),this.stackPayways.map((function(e){return{payAmount:e.usingAmount,routerInfo:{routerWayId:e.routerWayId,paymentWayToken:e.paymentWayToken},brandId:e.brandId,ticketType:e.type}}))},weicatPaysubmit:function(){var e=this;wx.j("G55");try{if(r((function(t){return t({isClick:!0,key:"wallet-submit-click",desc:"钱包页面-点击支付提交按钮",extend:{needAmount:e.data.needAmount,selectAmount:e.data.selectAmount}})})),0==this.data.selectAmount)return;0==this.data.needAmount?(r((function(e){return e({key:"wallet-submit-start",desc:"钱包页面-全额支付提交"})})),n.mainBusiness.requestSubmit({walletInfos:this.getPaymentWalletInfos(),restAmount:0,submitCallBack:function(t){if(wx.j("f4w"),c=t,66==t.head.code){r((function(e){return e({key:"wallet-start-risk-check",desc:"钱包页面-开始风控校验"})}));var a=t.riskAndPwdInfos;a.find((function(e){return 1==e.verifyCodeType}))?e.setData({showSms:!0,showPhoneNo:t.showPhoneNo,sendPhone:t.sendPhone,payToken:t.tradeNo||e.data.payToken,sendPhoneAreaCode:t.sendPhoneAreaCode}):(n.cwx.showToast({title:"暂时无法使用钱包支付",icon:"none"}),r((function(e){return e({type:"warning",key:"wallet-risk-check-error",level:"p2",desc:"钱包页面-风控校验失败",extend:a})})),setTimeout((function(){wx.j("lIs"),n.cwx.navigateBack()}),2e3))}else r((function(e){return e({type:"warning",key:"wallet-risk-check-fail",level:"p2",desc:"钱包页面-风控校验异常"})})),wx.showToast({title:t.head.message||"系统异常，请稍后再试",icon:"error"})}})):this.backWithPayway()}catch(e){r((function(t){return t({type:"warning",key:"catch-error",level:"p1",desc:"钱包页面-支付提交报错",error:e})}))}},backWithPayway:function(){wx.j("ehq");var e=n.cwx.getCurrentPage();n.Util.clearPaymentTraceId(),r((function(e){return e({key:"wallet-backWithPayway",desc:"钱包页面-带钱包选项返回支付首页"})})),e.navigateBack({type:"usingWallet",selectAmount:Number(this.data.selectAmount)>0?this.data.selectAmount:0,walletInfos:this.getPaymentWalletInfos()})},onSmsClose:function(){wx.j("I5M"),this.setData({showSms:!1}),r((function(e){return e({isClick:!0,key:"wallet-close-sms",desc:"钱包页面-点击关闭短息浮层按钮"})}))},onSmsSubmitpay:function(e){var t=this;wx.j("qMn"),r((function(t){return t({isClick:!0,key:"wallet-sms-submit-click",desc:"钱包页面-点击短信浮层提交按钮",extend:e})}));var a={vChainToken:c.vChainToken,riskAndPwdInfos:[{riskVerifyToken:e.detail.riskVerifyToken,verifyCodeType:e.detail.verifyCodeType,verifyRequestId:e.detail.verifyRequestId}]};n.mainBusiness.requestSubmit({isSmsSubmit:!0,paymentTraceId:c.paymentTraceId,walletInfos:this.getPaymentWalletInfos(),restAmount:0,riskParam:a,smsSubmitCallBack:function(){wx.j("d9u"),t.setData({showSms:!1})}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/stable/paywallet/paywallet.js'});require("pages/paynew/component/stable/paywallet/paywallet.js");;__wxRoute = "pages/paynew/paywallet/paywallet";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/paywallet/paywallet.js";define("pages/paynew/paywallet/paywallet.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js"),r=require("../../thirdPlugin/paynew/common/utils.js");(0,e.CPage)({data:{currentVersion:""},onLoad:function(){var e=this;(0,r.getAbTestVersionAndTrace)({traceKey:"paywallet_onLoad"}).then((function(r){var t=r.value;wx.j("Cyw"),e.setData({currentVersion:t})}))}});
},{isPage:true,isComponent:true,currentFile:'pages/paynew/paywallet/paywallet.js'});require("pages/paynew/paywallet/paywallet.js");$gwx38_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_5 || [];
function gz$gwx38_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_1
}
function gz$gwx38_XC_5_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_2)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_2
__WXML_GLOBAL__.ops_cached.$gwx38_XC_5_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_5_2);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_2
}
function gz$gwx38_XC_5_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_3)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_3
__WXML_GLOBAL__.ops_cached.$gwx38_XC_5_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'currentVersion']],[1,'ab_release']])
Z([[7],[3,'options']])
Z([[2,'==='],[[7],[3,'currentVersion']],[1,'ab_stable']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_5_3);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_5_3
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_5=true;
var x=['./pages/paynew/component/release/wxpay/index.wxml','./pages/paynew/component/stable/wxpay/index.wxml','./pages/paynew/wxPay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx38_XC_5_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx38_XC_5_3()
var aHE=_v()
_(r,aHE)
if(_oz(z,0,e,s,gg)){aHE.wxVkey=1
var tIE=_n('release-wxpay')
_rz(z,tIE,'options',1,e,s,gg)
_(aHE,tIE)
}
else if(_oz(z,2,e,s,gg)){aHE.wxVkey=2
var eJE=_n('stable-wxpay')
_rz(z,eJE,'options',3,e,s,gg)
_(aHE,eJE)
}
else{aHE.wxVkey=3
}
aHE.wxXCkey=1
aHE.wxXCkey=3
aHE.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/release/wxpay/index.wxml'] = [$gwx38_XC_5, './pages/paynew/component/release/wxpay/index.wxml'];else __wxAppCode__['pages/paynew/component/release/wxpay/index.wxml'] = $gwx38_XC_5( './pages/paynew/component/release/wxpay/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/component/stable/wxpay/index.wxml'] = [$gwx38_XC_5, './pages/paynew/component/stable/wxpay/index.wxml'];else __wxAppCode__['pages/paynew/component/stable/wxpay/index.wxml'] = $gwx38_XC_5( './pages/paynew/component/stable/wxpay/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/wxPay/index.wxml'] = [$gwx38_XC_5, './pages/paynew/wxPay/index.wxml'];else __wxAppCode__['pages/paynew/wxPay/index.wxml'] = $gwx38_XC_5( './pages/paynew/wxPay/index.wxml' );
	;__wxRoute = "pages/paynew/component/release/wxpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/release/wxpay/index.js";define("pages/paynew/component/release/wxpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../payMidstage"),a=e.Business.sendUbtWrap;Component({properties:{options:{}},data:{},lifetimes:{attached:function(){var i=this.properties.options&&this.properties.options.sig;a((function(e){wx.j("fLL"),e({key:"wxpay-page-onLoad",desc:"加载 wxpay 页面",isPageHook:!0}),i||e({type:"warning",key:"wxpay-param-error",desc:"加载 wxpay 失败，没有签名"})})),i?e.mainBusiness.h5CashierSubmitWxPay({sig:decodeURIComponent(i),isFromWxPayPage:!0}):e.cwx.navigateBack()},detached:function(){a((function(e){wx.j("bFA"),e({key:"wxpay-page-unLoad",desc:"wxpay 页面卸载",isPageHook:!0})}))}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/release/wxpay/index.js'});require("pages/paynew/component/release/wxpay/index.js");;__wxRoute = "pages/paynew/component/stable/wxpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/component/stable/wxpay/index.js";define("pages/paynew/component/stable/wxpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../payMidstage"),a=e.Business.sendUbtWrap;Component({properties:{options:{}},data:{},lifetimes:{attached:function(){var i=this.properties.options&&this.properties.options.sig;a((function(e){wx.j("RDU"),e({key:"wxpay-page-onLoad",desc:"加载 wxpay 页面",isPageHook:!0}),i||e({type:"warning",key:"wxpay-param-error",desc:"加载 wxpay 失败，没有签名"})})),i?e.mainBusiness.h5CashierSubmitWxPay({sig:decodeURIComponent(i),isFromWxPayPage:!0}):e.cwx.navigateBack()},detached:function(){a((function(e){wx.j("VXU"),e({key:"wxpay-page-unLoad",desc:"wxpay 页面卸载",isPageHook:!0})}))}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/paynew/component/stable/wxpay/index.js'});require("pages/paynew/component/stable/wxpay/index.js");;__wxRoute = "pages/paynew/wxPay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/wxPay/index.js";define("pages/paynew/wxPay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../cwx/cwx.js"),n=require("../../thirdPlugin/paynew/common/utils.js");(0,r.CPage)(Object.assign({pageId:"10320674321",checkPerformance:!0,data:{currentVersion:"",options:{}},onLoad:function(r){var t=this;(0,n.getAbTestVersionAndTrace)(e(e({},r),{},{traceKey:"wxpay_onLoad"})).then((function(e){var n=e.value;wx.j("cFX"),t.setData({currentVersion:n,options:r})}))}},{}));
},{isPage:true,isComponent:true,currentFile:'pages/paynew/wxPay/index.js'});require("pages/paynew/wxPay/index.js");$gwx38_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_6 || [];
function gz$gwx38_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[9],[[9],[[8],'canWebView',[[7],[3,'canWebView']]],[[8],'url',[[7],[3,'url']]]],[[8],'wsg',[[7],[3,'wsg']]]],[[8],'showShareFloat',[[7],[3,'showShareFloat']]]],[[8],'shareType',[[7],[3,'shareType']]]],[[8],'floatTitle',[[7],[3,'floatTitle']]]])
Z([3,'cwebshare'])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_6=true;
var x=['./pages/paynew/payWebview/index.wxml','../../../cwx/component/cwebview/cwebshare.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_6_1()
var oLE=e_[x[0]].i
_ai(oLE,x[1],e_,x[0],1,1)
var xME=_v()
_(r,xME)
var oNE=_oz(z,1,e,s,gg)
var fOE=_gd(x[0],oNE,e_,d_)
if(fOE){
var cPE=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xME.wxXCkey=3
fOE(cPE,cPE,xME,gg)
gg.f=cur_globalf
}
else _w(oNE,x[0],2,14)
oLE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/paynew/payWebview/index.wxml'] = [$gwx38_XC_6, './pages/paynew/payWebview/index.wxml'];else __wxAppCode__['pages/paynew/payWebview/index.wxml'] = $gwx38_XC_6( './pages/paynew/payWebview/index.wxml' );
	;__wxRoute = "pages/paynew/payWebview/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/paynew/payWebview/index.js";define("pages/paynew/payWebview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/createClass"),o=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/inherits"),n=require("../../../@babel/runtime/helpers/createSuper"),s=e(require("../../../cwx/component/cwebview/CWebviewBaseClass.js")),i=require("../../../cwx/cwx.js"),c=require("../../thirdPlugin/paynew/common/utils.js");(new(function(e){t(a,e);var s=n(a);function a(){var e;o(this,a);for(var r=arguments.length,t=new Array(r),n=0;n<r;n++)t[n]=arguments[n];return(e=s.call.apply(s,[this].concat(t))).type="pay",e.pageId="10320674321",e.preOnLoad=function(e){wx.j("8H5");try{(0,c.sendUbtMainWrap)((function(r){return r({type:"info",key:"payWebView—preOnLoad",desc:"打开payWebView",extend:e})}))}catch(r){try{(0,c.sendUbtMainWrap)((function(o){return o({type:"warning",key:"payWebview_preOnLoad_catch_error",desc:"payWebview执行出错",level:"p2",error:r,extend:e})}))}catch(e){console.error(e)}}},e.invokeCallback=function(e){wx.j("Dgw"),console.log("payWebview invokeCallback",e),this.observerKey&&i.cwx.Observer.noti(this.observerKey,{type:"unload",options:{data:e}})},e.onSocketMessage=function(e,r){wx.j("jFZ"),console.log("payWebview onSocketMessage",e),i.cwx.Observer.noti(this.observerKey,{type:"socketMessage",options:{msg:e,socketClient:r}})},e.onSocketOpen=function(e,r){wx.j("HHB"),console.log("payWebview onSocketOpen",this,e,this.socketClient),i.cwx.Observer.noti(this.observerKey,{type:"socketOpen",options:{opt:e,socketClient:r}})},e.onSocketClose=function(e,r){wx.j("pQN"),console.log("payWebview onSocketClose",e,r),i.cwx.Observer.noti(this.observerKey,{type:"socketClose",options:{opt:e,socketClient:r}})},e.onSocketError=function(e){wx.j("0Q7"),console.log("payWebview onSocketError",e),i.cwx.Observer.noti(this.observerKey,{type:"socketError",options:{error:e}})},e}return r(a)}(s.default))).register();
},{isPage:true,isComponent:true,currentFile:'pages/paynew/payWebview/index.js'});require("pages/paynew/payWebview/index.js");