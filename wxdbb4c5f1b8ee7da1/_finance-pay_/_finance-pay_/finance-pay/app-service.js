var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['finance-pay/pages/cashier/components/bonus-pay-type/index.json'] = {"usingComponents":{}};
		__wxAppCode__['finance-pay/pages/cashier/components/cashier-order-fee/index.json'] = {"usingComponents":{"pay-order-info":"../pay-order-info/index"}};
		__wxAppCode__['finance-pay/pages/cashier/components/credit-pay-type/index.json'] = {"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}};
		__wxAppCode__['finance-pay/pages/cashier/components/ecny-pay-type/index.json'] = {"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}};
		__wxAppCode__['finance-pay/pages/cashier/components/ecny-wallet/index.json'] = {"usingComponents":{}};
		__wxAppCode__['finance-pay/pages/cashier/components/mt-pay-type/index.json'] = {"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}};
		__wxAppCode__['finance-pay/pages/cashier/components/pass-mt-pay/index.json'] = {"usingComponents":{}};
		__wxAppCode__['finance-pay/pages/cashier/components/pass-verify/index.json'] = {"usingComponents":{"pass-mt-pay":"../pass-mt-pay/index"}};
		__wxAppCode__['finance-pay/pages/cashier/components/pay-order-info/index.json'] = {"usingComponents":{}};
		__wxAppCode__['finance-pay/pages/cashier/components/pay-type-cell/index.json'] = {"usingComponents":{}};
		__wxAppCode__['finance-pay/pages/cashier/components/pay-type/index.json'] = {"usingComponents":{"pay-type-cell":"../pay-type-cell/index"}};
		__wxAppCode__['finance-pay/pages/cashier/index.json'] = {"navigationBarBackgroundColor":"#f5f5f5","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","navigationBarTitleText":"支付订单","usingComponents":{"cashier-order-fee":"./components/cashier-order-fee/index","pay-type":"./components/pay-type/index","ecny-pay-type":"./components/ecny-pay-type/index","credit-pay-type":"./components/credit-pay-type/index","mt-pay-type":"./components/mt-pay-type/index","pay-type-cell":"./components/pay-type-cell/index","bonus-pay-type":"./components/bonus-pay-type/index","ecny-wallet":"./components/ecny-wallet/index","pass-verify":"./components/pass-verify/index"}};
		__wxAppCode__['finance-pay/pages/debug/index.json'] = {"navigationBarBackgroundColor":"#f5f5f5","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","navigationBarTitleText":"DEMO 提交订单","usingComponents":{}};
		__wxAppCode__['finance-pay/pages/debug/result.json'] = {"navigationBarBackgroundColor":"#f5f5f5","navigationBarTextStyle":"black","navigationBarTitleText":"DEMO 支付结果页","usingComponents":{}};
		__wxAppCode__['finance-pay/pages/h5/index.json'] = {"navigationBarBackgroundColor":"#f5f5f5","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","usingComponents":{}};
		__wxAppCode__['finance-pay/pages/promotion/index.json'] = {"navigationBarBackgroundColor":"#f5f5f5","backgroundColorBottom":"#f5f5f5","backgroundColorTop":"#f5f5f5","navigationBarTextStyle":"black","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./finance-pay/pages/cashier/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./finance-pay/pages/debug/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./finance-pay/pages/debug/result.wxml"]=["./footer.wxml",];__WXML_DEP__["./finance-pay/pages/h5/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./finance-pay/pages/promotion/index.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50 || [];
function gz$gwx50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_1)return __WXML_GLOBAL__.ops_cached.$gwx50_1
__WXML_GLOBAL__.ops_cached.$gwx50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'suspend-menu-box'])
Z([[7],[3,'title']])
Z([3,'info'])
})(__WXML_GLOBAL__.ops_cached.$gwx50_1);return __WXML_GLOBAL__.ops_cached.$gwx50_1
}
__WXML_GLOBAL__.ops_set.$gwx50=z;
__WXML_GLOBAL__.ops_init.$gwx50=true;
var nv_require=function(){var nnm={"p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml']={};
f_['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml']['tools'] =f_['./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] || nv_require("p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
f_['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml']['tools']();

f_['./finance-pay/pages/cashier/components/pass-verify/index.wxml']={};
f_['./finance-pay/pages/cashier/components/pass-verify/index.wxml']['tools'] =f_['./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] || nv_require("p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
f_['./finance-pay/pages/cashier/components/pass-verify/index.wxml']['tools']();

f_['./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs'] = nv_require("p_./finance-pay/pages/cashier/wxs/mt-pay-tools.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_getBankIcon:(function (nv_bank){nv_bank=undefined===nv_bank?({}):nv_bank;var nv_icon = nv_bank.nv_icon || ({});return((nv_bank && +nv_bank.nv_status === 1 ? nv_icon.nv_disable:nv_icon.nv_enable) || '')}),nv_getBottomLabels:(function (nv_labels){nv_labels=undefined===nv_labels?[]:nv_labels;return(nv_labels.nv_slice(0,3) || [])}),nv_cardSelected:(function (nv_selectedBankIndex,nv_bankIndex){return(Number)(nv_selectedBankIndex) === Number(nv_bankIndex)}),nv_compareFee:(function (nv_fee1,nv_fee2){return(Number)(nv_fee1 || 0) > Number(nv_fee2 || 0)}),});return nv_module.nv_exports;}

var x=['./finance-pay/pages/cashier/components/suspend-menu/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
var oD=_n('slot')
_rz(z,oD,'name',2,e,s,gg)
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/suspend-menu/index.wxml'] = [$gwx50, './finance-pay/pages/cashier/components/suspend-menu/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/suspend-menu/index.wxml'] = $gwx50( './finance-pay/pages/cashier/components/suspend-menu/index.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/app.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){

},{isPage:false,isComponent:false,currentFile:'finance-pay/app.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/business/common-callback.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function r(r){return r&&r.__esModule?r:{default:r}}function e(r,e){wx.switchTab({url:"/index/pages/mt/mt",fail:function(r){(0,s.reportDetailJsError)("收银台 switchTab 跳转失败",{error:r,payStatus:e},"error")}}),wx.navigateBackMiniProgram({extraData:{tradeno:r,isPayed:e},fail:function(r){(0,s.reportDetailJsError)("收银台 navigateBackMiniProgram 跳转失败",{error:r,payStatus:e},"error")}})}function o(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){};a.default.isSameMiniprogram?wx.navigateBack({delta:1,success:r}):e(a.default.tradeno,!1)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.callbackSDKPay=exports.setResultStorageSync=exports.backMiniprogram=exports.backOtherMiniprogram=exports.redirectToCurrMiniprogram=exports.handleCommonError=exports.CommonErrorLevel=void 0;var t=Object.assign||function(r){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var t in o)Object.prototype.hasOwnProperty.call(o,t)&&(r[t]=o[t])}return r},a=r(require("../common/env")),n=r(require("./common-error")),i=r(require("../common/util")),c=r(require("../common/constants")),s=require("../common/monitor"),l=getApp(),u={TOAST:1,MODAL_EXIT:2,MODAL:3,EXIT:4,INLINE:5,REFRESH:6},f=c.default.FINANCE_PAY_RESULT;exports.CommonErrorLevel=u,exports.handleCommonError=function(r){var e=r.code,t=r.level,a=r.message;if(!t){var c=function(r){var e=new n.default("0",u.TOAST,"网络异常，请稍后重试");return(0,s.reportDetailJsError)("[js]页面内异常",{formatObj:i.default.formatError(r)},"error"),e}(r);e=c.code,t=c.level,a=c.message}var l=a;switch(5!==t&&(l+="("+e+")"),t){case u.TOAST:wx.showToast({icon:"none",title:l});break;case u.MODAL_EXIT:case u.EXIT:wx.showModal({title:"提示",content:l,showCancel:!1,confirmText:"知道了",confirmColor:"#222222",success:function(r){r.confirm&&o()}});break;case u.MODAL:wx.showModal({content:l,showCancel:!1,confirmText:"知道了",confirmColor:"#222222",success:function(r){r.confirm}});break;case u.INLINE:case u.REFRESH:}},exports.redirectToCurrMiniprogram=function(r){wx.redirectTo({url:r,success:function(){(0,s.reportDetailJsError)("收银台 redirectTo 跳转成功",{data:"跳转成功"})},fail:function(r){(0,s.reportDetailJsError)("收银台 redirectTo 跳转失败",{error:r},"error")}})},exports.backOtherMiniprogram=e,exports.backMiniprogram=o,exports.setResultStorageSync=function(r){try{var e=a.default.merchantQueryParams.extParam,o=e?JSON.parse(e):"",t=o&&o.orderId,n=t?t+"_"+r:r;wx.setStorageSync(f,JSON.stringify(function(r,e,o){return e in r?Object.defineProperty(r,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):r[e]=o,r}({},a.default.tradeno,n)))}catch(e){(0,s.reportDetailJsError)("setStorageSync 方法异常",{error:e,formatObj:i.default.formatError(e),key:a.default.tradeno,value:r})}},exports.callbackSDKPay=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};l.financePay&&l.financePay.callbackSDKPay&&l.financePay.callbackSDKPay(r,t({},e,{tradeNo:a.default.tradeno}))}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/business/common-callback.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/business/common-error.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){function t(e,o,r){!function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}(this,t);var n=function(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=typeof t&&"function"!=typeof t?e:t}(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,r));return n.name="CommonError",n.code="0",n.level=1,n.code=e,n.level=o,n}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}(t,Error),t}();exports.default=e}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/business/common-error.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/business/encrypt.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.encrypt=void 0;var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(e[a]=r[a])}return e},r=e(require("../common/constants")),a=e(require("../common/env")),n=e(require("../common/sm2/index"));exports.encrypt=function(e){var c=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],o=["pay_password","verify_type","auth_json","auth_json_signature"];c.length&&(o=c);var f=[],d=t({},e),s="";for(var u in s=a.default.envRuntime===r.default.ENV_RUNTIME.test?"04a78b0cd259f77265c2cddda7a5f2088e90056df661e1620db12b575372e91e60b8d3326a4e6e8bf3dde9309624aa335257374f7e03f680f98e7f99296c2dc711":"044232533174f048e3ae6e6dc86ae8aa93720a5c12151863c1200499fa1a4bdbf78ff3c97b77168d66b61ae81a937df416554ec3e82cbc305c83a961ca970bfc2c",d)d.hasOwnProperty(u)&&""!==d[u]&&-1!==o.indexOf(u)&&(d[u]="04"+n.default.doEncrypt(d[u].toString(),s,1),f.push(u));return f.length?t({},d,{encrypt_params:JSON.stringify(f),encrypt_type:3}):t({},d)}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/business/encrypt.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/business/subscribe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=Object.assign||function(e){for(var s=1;s<arguments.length;s++){var t=arguments[s];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e};exports.subscribeHandler=function(s,t){if(s){var u=r.default.tmplIds;if(!u||0===u.length)return void s(t);u&&u.length>3&&(u=u.slice(0,3));var c={};wx.requestSubscribeMessage({tmplIds:u,success:function(e){c.status="success",c.subscribeMessageSuccess=e},fail:function(e){c.status="fail",c.subscribeMessageFail=e},complete:function(u){c.subscribeMessageComplete=u,r.default.setSubscribeMessage(c),s(e({},t,{subscribeMessage:c}))}})}};var s,t=require("../common/env"),r=(s=t)&&s.__esModule?s:{default:s}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/business/subscribe.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/ajax.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var r=e(require("./util")),a=e(require("../business/common-error")),t=require("../business/common-callback"),o=require("../common/monitor"),s={ajaxBusinessError:"ajax_business_error_callback",ajaxWXFailCallback:"ajax_wx_fail_callback"};exports.default=function(e,i){return new Promise((function(n,l){wx.showLoading({title:"加载中"}),wx.request({url:e,data:i,header:{"Content-Type":"application/x-www-form-urlencoded"},method:"POST",timeout:2e4,success:function(u){if(wx.hideLoading(),200===u.statusCode){var d=r.default.getProp(u,["data","status"],""),c=r.default.getProp(u,["data","data"],{}),f=r.default.getProp(u,["data","error"],{});if("success"===d)n(c);else{var m=f.code,p=void 0===m?0:m,x=f.message,g=void 0===x?"默认异常":x;(0,o.reportDetailAjaxError)("[server_api_业务报错]"+e+"-"+g+"("+p+")",{data:i,error:f},"info"),(0,o.reportMetric)(s.ajaxBusinessError,{message:g+"("+p+")"}),l(f)}}else{var _=new a.default("0",t.CommonErrorLevel.TOAST,u.statusCode+"-"+u.errMsg);(0,o.reportDetailAjaxError)("[server_api_http 非 200 请求]"+e,{data:i,error:_,message:_&&_.toString()},"info"),l(_)}},fail:function(n){var u=new a.default("0",t.CommonErrorLevel.TOAST,n.errMsg);(0,o.reportDetailAjaxError)("[server_api_fail回调]"+e.split("?")[0],{data:i,error:u,message:u&&u.toString(),formatObj:r.default.formatError(n)}),(0,o.reportMetric)(s.ajaxWXFailCallback,{message:u&&u.toString()}),l(u)},complete:function(){wx.hideLoading()}})}))}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/ajax.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/analytics.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,a=Object.assign||function(e){for(var a=1;a<arguments.length;a++){var t=arguments[a];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},t=require("./env"),r=(e=t)&&e.__esModule?e:{default:e},o=require("../../scripts/analytics"),n={category:"pay"},i=function(){return{tradeno:r.default.tradeno,from:r.default.merchantQueryParams.from,app_id:r.default.merchantQueryParams.callbackAppId,app:r.default.staticData.nb_app,source:r.default.staticData.nb_source}};module.exports={systemCheck:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};o&&o.systemCheck(e,a({},r.default.commonParams,t),n)},pageView:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};o&&o.pageView(e,a({},i(),{custom:t}),n)},moduleView:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};o&&o.moduleView(e,a({},i(),t),n)},moduleClick:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};o&&o.moduleClick(e,a({},i(),t,{technology_log_version:r.default.commonParams.nb_version,priority:"normal"}),n)}}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/analytics.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var a=Object.assign||function(a){for(var e=1;e<arguments.length;e++){var s=arguments[e];for(var r in s)Object.prototype.hasOwnProperty.call(s,r)&&(a[r]=s[r])}return a};exports.default=a({},{WX_JSPAY:"wxjspay",ECNY_PAY:"dcep",MT_BACKUP_PAY:"mtbackuppay",CREDIT_PAY:"creditpay",SHOW_MTPAY_EVENT:"finance-pay-show-mtpay",DATA_SWITCH_EVENT:"finance-pay-data-switch",DISABLED_BONUS_EVENT:"finance-pay-disabled-bonus",CHANGE_PAY_TYPE:"finance-pay-change-pay-type",ON_HIDE_EVENT:"finance-pay-on-hide",SHOW_MTPAY_PASSWORD_VERIFY_EVENT:"finance-pay-show-mtpay-password",FINANCE_PAY_RESULT:"FINANCE_PAY_RESULT",ON_ORDER_SUCCESS_EVENT:"ON_ORDER_SUCCESS_EVENT",COMMON_TTI_POINT:20},{STORAGE_RESULT:{default:"default",success:"success",fail:"fail",cancel:"cancel"},TTI_POINTS:{wxde8ac0a21135c07d:21,wx77af438b3505c00e:22},CASHIER_TYPE_FOR_BUSINESS:{preposedCashier:"preposed-cashier",standardMiniprogramCashier:"standard-miniprogram-cashier",standardH5Cashier:"standard-h5-cashier"},PAY_TYPE_FOR_BUSINESS:{wx:"wxpay",mt:"mtpay"},ENV_RUNTIME:{test:"test",staging:"staging",production:"production"},PAY_TYPE_STATUS:{normal:0,weak:1,unstable:2,exceedLimit:4},VERIFY_PARAMS:{verify_type:1,verifyNo:402,partnerid:404,risk_partnerid:404,scene:628},FIND_PASSWORD_PARAMS:{riskScene:611,scene:416},VERIFY_TYPE:{password:1,dynamicNoPassword:8}},{cashierTypeForBusiness:{preposedCashier:"preposed-cashier",standardMiniprogramCashier:"standard-miniprogram-cashier",standardH5Cashier:"standard-h5-cashier",exceptionCashier:"exception-cashier"},payTypeForBusiness:{wx:"wxpay",mt:"mtpay"},payResult:{default:"default",success:"success",fail:"fail",cancel:"cancel"},envRuntime:{test:"test",staging:"staging",production:"production"}})}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/env.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},t=function(){function e(e,t){for(var n=0;n<t.length;n++){var i=t[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(e,i.key,i)}}return function(t,n,i){return n&&e(t.prototype,n),i&&e(t,i),t}}(),n=new(function(){function n(){(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")})(this,n),this.tradeno="",this.payToken="",this.envRuntime="",this.swimlane="",this.orderNo="",this.verifyToken="",this.promotion={},this.tmplIds=[],this.payResultInfo=[],this.subscribeMessage={},this.isSameMiniprogram=!1,this.payMemberId={},this.fromSDK="0",this.staticData={nb_platform:"touch",nb_platform_risk:"touch",nb_container:"miniprogram",nb_source:"miniprogram",nb_app:"weixin"},this.merchantQueryParams={callbackAppId:"",callbackPath:"",from:"",extParam:"",callbackType:"redirectTo",h5Scheme:"/index/pages/h5/h5?weburl=",rootPath:""},this.commonParams={app:"weixin",source:"miniprogram",token:"",userid:"",openid:"",app_id:"",nb_appversion:"0.0.0",nb_uuid:"empty_miniprogram",nb_location:"0_0",nb_ci:0,wxSDKVersion:"",pay_success_url:"https://i.meituan.com?placeholder=financepay",nb_version:"6.2.0",sdkVersion:"4.1.1",outer_business_data:""},this.queryUrlParams={}}return t(n,[{key:"setTradeNo",value:function(e){this.tradeno=e}},{key:"setCommonParams",value:function(t){this.commonParams=e({},this.commonParams,t)}},{key:"setQueryUrlParams",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.queryUrlParams=e}},{key:"setEnvRuntime",value:function(e){this.envRuntime=e}},{key:"setOrderNo",value:function(e){this.orderNo=e}},{key:"setPayToken",value:function(e){this.payToken=e}},{key:"setVerifyToken",value:function(e){this.verifyToken=e}},{key:"setTmplIds",value:function(e){this.tmplIds=e}},{key:"setPromotion",value:function(e){this.promotion=e}},{key:"setPayResultInfo",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.payResultInfo={payResultStatus:e,resultSouceType:t,errorMessage:n}}},{key:"setSubscribeMessage",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.subscribeMessage=e}},{key:"setIsSameMiniprogram",value:function(e){this.isSameMiniprogram=e}},{key:"setPayMemberId",value:function(e){this.payMemberId=e}},{key:"setFromSDK",value:function(e){this.fromSDK=e}},{key:"setMerchantQueryParams",value:function(t){this.merchantQueryParams=e({},this.merchantQueryParams,t)}},{key:"setSwimlane",value:function(e){this.swimlane=e}}]),n}());exports.default=n}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/env.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/initialize.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.h5Init=exports.init=void 0;var t=require("./monitor"),r=e(require("./env")),n=e(require("./constants")),o=function(e){return(0,t.reportDetailJsError)("[initalize]business params "+(function(){var e=getCurrentPages();return e[e.length-1].route}()||""),{options:e}),e.sdkVersion?e:function(e){var t={};return Object.keys(e).forEach((function(r){t[r]=decodeURIComponent(e[r])})),t}(e)};exports.init=function(e){(function(e){var t=e.mtUserId,n=o(e),i=n.tradeno,u=void 0===i?"":i,a=n.from,s=n.callback_app_id;r.default.setQueryUrlParams(n),r.default.setTradeNo(u),r.default.setCommonParams({tradeno:u||"",from:a,userid:t,app_id:s})})(e),(0,t.owlStart)(e.runtime===n.default.envRuntime.test)},exports.h5Init=function(e){(0,t.owlStart)(e.runtime===n.default.envRuntime.test)}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/initialize.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/mitt.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t={all:e=e||new Map,on:function(t,n){var i=e.get(t);i?i.push(n):e.set(t,[n])},off:function(t,n){var i=e.get(t);i&&(n?i.splice(i.indexOf(n)>>>0,1):e.set(t,[]))},emit:function(t,n){var i=e.get(t);i&&i.slice().map((function(e){e(n)})),(i=e.get("*"))&&i.slice().map((function(e){e(t,n)}))}};exports.default=t}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/mitt.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/monitor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportSpeed=exports.reportPoint=exports.reportPageLoad=exports.reportDetailResourceError=exports.reportDetailAjaxError=exports.reportDetailJsError=exports.reportDetailError=exports.reportMetric=exports.pushError=exports.owlStart=void 0;var r,e=Object.assign||function(r){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(r[o]=t[o])}return r},t=require("./env"),o=(r=t)&&r.__esModule?r:{default:r},a=void 0,n=void 0,p=function(){return{tradeno:o.default.tradeno,from:o.default.merchantQueryParams.from,app_id:o.default.merchantQueryParams.callbackAppId,app:o.default.staticData.nb_app,source:o.default.staticData.nb_source,userid:o.default.commonParams.userid,nbVersion:o.default.commonParams.nb_version,sdkVersion:o.default.commonParams.sdkVersion}},i=function(r){n&&n.error.pushError(r,!0)},s=function(r,e,t,o){try{delete e.app,i({content:""+JSON.stringify(e),category:t,sec_category:r,level:o})}catch(r){try{i({content:""+r.stack,category:"jsError",sec_category:"monitor reportDetailError 函数出现异常",level:"error"})}catch(r){}}},c=function(r,e,t){var o=r,a=null;return function(){var r=this,t=arguments;clearTimeout(a),a=setTimeout((function(){o.apply(r,t)}),e)}}((function(){a.report(),a.clearMetric()}),1e3);exports.owlStart=function(){var r=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];try{var t={project:"com.sankuai.fspfepayresource.finance.pay",devMode:r,page:{sample:1,auto:!1},resource:{sample:1,errSample:1},onErrorPush:function(r){return r.updateTags(e({},p()))}},o=getApp();n=new(o&&o.owl).OWL(t),a=n&&n.newMetric(),n&&n.resetPv()}catch(r){}},exports.pushError=i,exports.reportMetric=function(r){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1;a||(a=n&&n.newMetric()),a&&"string"==typeof r&&(a.setTags(e({},p(),t)),a.setMetric(r,o),c())},exports.reportDetailError=s,exports.reportDetailJsError=function(r,e){s(r,e,"jsError",arguments.length>2&&void 0!==arguments[2]?arguments[2]:"info")},exports.reportDetailAjaxError=function(r,e){s(r,e,"ajaxError",arguments.length>2&&void 0!==arguments[2]?arguments[2]:"error")},exports.reportDetailResourceError=function(r,e){s(r,e,"resourceError",arguments.length>2&&void 0!==arguments[2]?arguments[2]:"info")},exports.reportPageLoad=function(){if(n)try{n.pageSpeed.pageLoad()}catch(r){}},exports.reportPoint=function(r){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;if(n){var t={position:r};e&&(t.duration=e),n.pageSpeed.addPoint(t)}},exports.reportSpeed=function(){if(n)try{n.pageSpeed.report()}catch(r){}}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/monitor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/asn1.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}function e(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}function n(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function r(t,e){return+t[e+2]<8?1:128&+t.substr(e+2,2)}function o(t,e){var n=r(t,e),o=t.substr(e+2,2*n);return o?(+o[0]<8?new s(o,16):new s(o.substr(2),16)).intValue():-1}function i(t,e){return e+2*(r(t,e)+1)}var u=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),s=require("./jsbn").BigInteger,c=function(){function t(){n(this,t),this.tlv=null,this.t="00",this.l="00",this.v=""}return u(t,[{key:"getEncodedHex",value:function(){return this.tlv||(this.v=this.getValue(),this.l=this.getLength(),this.tlv=this.t+this.l+this.v),this.tlv}},{key:"getLength",value:function(){var t=this.v.length/2,e=t.toString(16);return e.length%2==1&&(e="0"+e),t<128?e:(128+e.length/2).toString(16)+e}},{key:"getValue",value:function(){return""}}]),t}(),a=function(r){function o(e){n(this,o);var r=t(this,(o.__proto__||Object.getPrototypeOf(o)).call(this));return r.t="02",e&&(r.v=function(t){var e=t.toString(16);if("-"!==e[0])e.length%2==1?e="0"+e:e.match(/^[0-7]/)||(e="00"+e);else{var n=(e=e.substr(1)).length;n%2==1?n+=1:e.match(/^[0-7]/)||(n+=2);for(var r="",o=0;o<n;o++)r+="f";e=(e=(r=new s(r,16)).xor(t).add(s.ONE)).toString(16).replace(/^-/,"")}return e}(e)),r}return e(o,r),u(o,[{key:"getValue",value:function(){return this.v}}]),o}(c),l=function(r){function o(e){n(this,o);var r=t(this,(o.__proto__||Object.getPrototypeOf(o)).call(this));return r.t="30",r.asn1Array=e,r}return e(o,r),u(o,[{key:"getValue",value:function(){return this.v=this.asn1Array.map((function(t){return t.getEncodedHex()})).join(""),this.v}}]),o}(c);module.exports={encodeDer:function(t,e){return new l([new a(t),new a(e)]).getEncodedHex()},decodeDer:function(t){var e=i(t,0),n=i(t,e),r=o(t,e),u=t.substr(n,2*r),c=n+u.length,a=i(t,c),l=o(t,c),f=t.substr(a,2*l);return{r:new s(u,16),s:new s(f,16)}}}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/asn1.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/ec.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,i){if(!(t instanceof i))throw new TypeError("Cannot call a class as a function")}var i=function(){function t(t,i){for(var e=0;e<i.length;e++){var n=i[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)}}return function(i,e,n){return e&&t(i.prototype,e),n&&t(i,n),i}}(),e=require("./jsbn").BigInteger,n=new e("3"),u=function(){function e(i,n){t(this,e),this.x=n,this.q=i}return i(e,[{key:"equals",value:function(t){return t===this||this.q.equals(t.q)&&this.x.equals(t.x)}},{key:"toBigInteger",value:function(){return this.x}},{key:"negate",value:function(){return new e(this.q,this.x.negate().mod(this.q))}},{key:"add",value:function(t){return new e(this.q,this.x.add(t.toBigInteger()).mod(this.q))}},{key:"subtract",value:function(t){return new e(this.q,this.x.subtract(t.toBigInteger()).mod(this.q))}},{key:"multiply",value:function(t){return new e(this.q,this.x.multiply(t.toBigInteger()).mod(this.q))}},{key:"divide",value:function(t){return new e(this.q,this.x.multiply(t.toBigInteger().modInverse(this.q)).mod(this.q))}},{key:"square",value:function(){return new e(this.q,this.x.square().mod(this.q))}}]),e}(),r=function(){function u(i,n,r,s){t(this,u),this.curve=i,this.x=n,this.y=r,this.z=null==s?e.ONE:s,this.zinv=null}return i(u,[{key:"getX",value:function(){return null===this.zinv&&(this.zinv=this.z.modInverse(this.curve.q)),this.curve.fromBigInteger(this.x.toBigInteger().multiply(this.zinv).mod(this.curve.q))}},{key:"getY",value:function(){return null===this.zinv&&(this.zinv=this.z.modInverse(this.curve.q)),this.curve.fromBigInteger(this.y.toBigInteger().multiply(this.zinv).mod(this.curve.q))}},{key:"equals",value:function(t){return t===this||(this.isInfinity()?t.isInfinity():t.isInfinity()?this.isInfinity():!!t.y.toBigInteger().multiply(this.z).subtract(this.y.toBigInteger().multiply(t.z)).mod(this.curve.q).equals(e.ZERO)&&t.x.toBigInteger().multiply(this.z).subtract(this.x.toBigInteger().multiply(t.z)).mod(this.curve.q).equals(e.ZERO))}},{key:"isInfinity",value:function(){return null===this.x&&null===this.y||this.z.equals(e.ZERO)&&!this.y.toBigInteger().equals(e.ZERO)}},{key:"negate",value:function(){return new u(this.curve,this.x,this.y.negate(),this.z)}},{key:"add",value:function(t){if(this.isInfinity())return t;if(t.isInfinity())return this;var i=this.x.toBigInteger(),n=this.y.toBigInteger(),r=this.z,s=t.x.toBigInteger(),l=t.y.toBigInteger(),h=t.z,o=this.curve.q,a=i.multiply(h).mod(o),c=s.multiply(r).mod(o),m=a.subtract(c),y=n.multiply(h).mod(o),f=l.multiply(r).mod(o),g=y.subtract(f);if(e.ZERO.equals(m))return e.ZERO.equals(g)?this.twice():this.curve.infinity;var v=a.add(c),d=r.multiply(h).mod(o),q=m.square().mod(o),I=m.multiply(q).mod(o),p=d.multiply(g.square()).subtract(v.multiply(q)).mod(o),B=m.multiply(p).mod(o),b=g.multiply(q.multiply(a).subtract(p)).subtract(y.multiply(I)).mod(o),w=I.multiply(d).mod(o);return new u(this.curve,this.curve.fromBigInteger(B),this.curve.fromBigInteger(b),w)}},{key:"twice",value:function(){if(this.isInfinity())return this;if(!this.y.toBigInteger().signum())return this.curve.infinity;var t=this.x.toBigInteger(),i=this.y.toBigInteger(),e=this.z,r=this.curve.q,s=this.curve.a.toBigInteger(),l=t.square().multiply(n).add(s.multiply(e.square())).mod(r),h=i.shiftLeft(1).multiply(e).mod(r),o=i.square().mod(r),a=o.multiply(t).multiply(e).mod(r),c=h.square().mod(r),m=l.square().subtract(a.shiftLeft(3)).mod(r),y=h.multiply(m).mod(r),f=l.multiply(a.shiftLeft(2).subtract(m)).subtract(c.shiftLeft(1).multiply(o)).mod(r),g=h.multiply(c).mod(r);return new u(this.curve,this.curve.fromBigInteger(y),this.curve.fromBigInteger(f),g)}},{key:"multiply",value:function(t){if(this.isInfinity())return this;if(!t.signum())return this.curve.infinity;for(var i=t.multiply(n),e=this.negate(),u=this,r=i.bitLength()-2;r>0;r--){u=u.twice();var s=i.testBit(r);s!==t.testBit(r)&&(u=u.add(s?this:e))}return u}}]),u}(),s=function(){function n(i,e,u){t(this,n),this.q=i,this.a=this.fromBigInteger(e),this.b=this.fromBigInteger(u),this.infinity=new r(this,null,null)}return i(n,[{key:"equals",value:function(t){return t===this||this.q.equals(t.q)&&this.a.equals(t.a)&&this.b.equals(t.b)}},{key:"fromBigInteger",value:function(t){return new u(this.q,t)}},{key:"decodePointHex",value:function(t){switch(parseInt(t.substr(0,2),16)){case 0:return this.infinity;case 2:case 3:return null;case 4:case 6:case 7:var i=(t.length-2)/2,n=t.substr(2,i),u=t.substr(i+2,i);return new r(this,this.fromBigInteger(new e(n,16)),this.fromBigInteger(new e(u,16)));default:return null}}}]),n}();module.exports={ECPointFp:r,ECCurveFp:s}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/ec.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}function t(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"1234567812345678";r=g.utf8ToHex(r);var a=g.leftPad(s.curve.a.toBigInteger().toRadix(16),64),n=g.leftPad(s.curve.b.toBigInteger().toRadix(16),64),o=g.leftPad(s.getX().toBigInteger().toRadix(16),64),i=g.leftPad(s.getY().toBigInteger().toRadix(16),64);t.length>128&&(t=t.substr(2,128));var u=t.substr(0,64),d=t.substr(64,64),y=g.hexToArray(r+a+n+o+i+u+d),c=4*r.length;y.unshift(255&c),y.unshift(c>>8&255);var v=l(y);return g.arrayToHex(l(v.concat(g.hexToArray(e))))}function r(e){var t=s.multiply(new n(e,16));return"04"+g.leftPad(t.getX().toBigInteger().toString(16),64)+g.leftPad(t.getY().toBigInteger().toString(16),64)}function a(){var e=g.generateKeyPairHex(),t=y.decodePointHex(e.publicKey);return e.k=new n(e.privateKey,16),e.x1=t.getX().toBigInteger(),e}var n=require("./jsbn").BigInteger,o=require("./asn1"),i=o.encodeDer,u=o.decodeDer,g=require("./utils"),l=require("./sm3"),d=g.generateEcparam(),s=d.G,y=d.curve,c=d.n,v=0;module.exports={generateKeyPairHex:g.generateKeyPairHex,doEncrypt:function(t,r){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1;t="string"==typeof t?g.hexToArray(g.utf8ToHex(t)):Array.prototype.slice.call(t),r=g.getGlobalCurve().decodePointHex(r);var o=g.generateKeyPairHex(),i=new n(o.privateKey,16),u=o.publicKey;u.length>128&&(u=u.substr(u.length-128));var d=r.multiply(i),s=g.hexToArray(g.leftPad(d.getX().toBigInteger().toRadix(16),64)),y=g.hexToArray(g.leftPad(d.getY().toBigInteger().toRadix(16),64)),c=g.arrayToHex(l([].concat(s,t,y))),f=1,x=0,h=[],p=[].concat(s,y),P=function(){h=l([].concat(e(p),[f>>24&255,f>>16&255,f>>8&255,255&f])),f++,x=0};P();for(var b=0,T=t.length;b<T;b++)x===h.length&&P(),t[b]^=255&h[x++];var H=g.arrayToHex(t);return a===v?u+H+c:u+c+H},doDecrypt:function(t,r){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},i=o.output,u=void 0===i?"string":i;r=new n(r,16);var d=t.substr(128,64),s=t.substr(192);a===v&&(d=t.substr(t.length-64),s=t.substr(128,t.length-128-64));var y=g.hexToArray(s),c=g.getGlobalCurve().decodePointHex("04"+t.substr(0,128)),f=c.multiply(r),x=g.hexToArray(g.leftPad(f.getX().toBigInteger().toRadix(16),64)),h=g.hexToArray(g.leftPad(f.getY().toBigInteger().toRadix(16),64)),p=1,P=0,b=[],T=[].concat(x,h),H=function(){b=l([].concat(e(T),[p>>24&255,p>>16&255,p>>8&255,255&p])),p++,P=0};H();for(var m=0,I=y.length;m<I;m++)P===b.length&&H(),y[m]^=255&b[P++];return g.arrayToHex(l([].concat(x,y,h)))===d?"array"===u?y:g.arrayToUtf8(y):"array"===u?[]:""},doSignature:function(e,o){var u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},l=u.pointPool,d=u.der,s=u.hash,y=u.publicKey,v=u.userId,f="string"==typeof e?g.utf8ToHex(e):g.arrayToHex(e);s&&(f=t(f,y=y||r(o),v));var x=new n(o,16),h=new n(f,16),p=null,P=null,b=null;do{do{var T=void 0;p=(T=l&&l.length?l.pop():a()).k,P=h.add(T.x1).mod(c)}while(P.equals(n.ZERO)||P.add(p).equals(c));b=x.add(n.ONE).modInverse(c).multiply(p.subtract(P.multiply(x))).mod(c)}while(b.equals(n.ZERO));return d?i(P,b):g.leftPad(P.toString(16),64)+g.leftPad(b.toString(16),64)},doVerifySignature:function(e,r,a){var o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},i=o.der,l=o.hash,d=o.userId,v="string"==typeof e?g.utf8ToHex(e):g.arrayToHex(e);l&&(v=t(v,a,d));var f=void 0,x=void 0;if(i){var h=u(r);f=h.r,x=h.s}else f=new n(r.substring(0,64),16),x=new n(r.substring(64),16);var p=y.decodePointHex(a),P=new n(v,16),b=f.add(x).mod(c);if(b.equals(n.ZERO))return!1;var T=s.multiply(x).add(p.multiply(b)),H=P.add(T.getX().toBigInteger()).mod(c);return f.equals(H)},getPoint:a,verifyPublicKey:g.verifyPublicKey}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/jsbn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";(function(){function t(t,i,o){null!=t&&("number"==typeof t?this.fromNumber(t,i,o):null==i&&"string"!=typeof t?this.fromString(t,256):this.fromString(t,i))}function i(){return new t(null)}function o(t){return"0123456789abcdefghijklmnopqrstuvwxyz".charAt(t)}function r(t,i){var o=M[t.charCodeAt(i)];return null==o?-1:o}function s(t){var o=i();return o.fromInt(t),o}function e(t){var i,o=1;return 0!=(i=t>>>16)&&(t=i,o+=16),0!=(i=t>>8)&&(t=i,o+=8),0!=(i=t>>4)&&(t=i,o+=4),0!=(i=t>>2)&&(t=i,o+=2),0!=(i=t>>1)&&(t=i,o+=1),o}function h(t){this.m=t}function n(t){this.m=t,this.mp=t.invDigit(),this.mpl=32767&this.mp,this.mph=this.mp>>15,this.um=(1<<t.DB-15)-1,this.mt2=2*t.t}function f(t,i){return t&i}function u(t,i){return t|i}function p(t,i){return t^i}function a(t,i){return t&~i}function c(t){if(0==t)return-1;var i=0;return 0==(65535&t)&&(t>>=16,i+=16),0==(255&t)&&(t>>=8,i+=8),0==(15&t)&&(t>>=4,i+=4),0==(3&t)&&(t>>=2,i+=2),0==(1&t)&&++i,i}function m(t){for(var i=0;0!=t;)t&=t-1,++i;return i}function l(){}function v(t){return t}function T(o){this.r2=i(),this.q3=i(),t.ONE.dlShiftTo(2*o.t,this.r2),this.mu=this.r2.divide(o),this.m=o}function y(){!function(t){R[O++]^=255&t,R[O++]^=t>>8&255,R[O++]^=t>>16&255,R[O++]^=t>>24&255,O>=L&&(O-=L)}((new Date).getTime())}function d(){if(null==E){for(y(),(E=new g).init(R),O=0;O<R.length;++O)R[O]=0;O=0}return E.next()}function D(){}function g(){this.i=0,this.j=0,this.S=new Array}var b,S="undefined"!=typeof navigator;S&&"Microsoft Internet Explorer"==navigator.appName?(t.prototype.am=function(t,i,o,r,s,e){for(var h=32767&i,n=i>>15;--e>=0;){var f=32767&this[t],u=this[t++]>>15,p=n*f+u*h;s=((f=h*f+((32767&p)<<15)+o[r]+(1073741823&s))>>>30)+(p>>>15)+n*u+(s>>>30),o[r++]=1073741823&f}return s},b=30):S&&"Netscape"!=navigator.appName?(t.prototype.am=function(t,i,o,r,s,e){for(;--e>=0;){var h=i*this[t++]+o[r]+s;s=Math.floor(h/67108864),o[r++]=67108863&h}return s},b=26):(t.prototype.am=function(t,i,o,r,s,e){for(var h=16383&i,n=i>>14;--e>=0;){var f=16383&this[t],u=this[t++]>>14,p=n*f+u*h;s=((f=h*f+((16383&p)<<14)+o[r]+s)>>28)+(p>>14)+n*u,o[r++]=268435455&f}return s},b=28),t.prototype.DB=b,t.prototype.DM=(1<<b)-1,t.prototype.DV=1<<b,t.prototype.FV=Math.pow(2,52),t.prototype.F1=52-b,t.prototype.F2=2*b-52;var B,w,M=new Array;for(B="0".charCodeAt(0),w=0;w<=9;++w)M[B++]=w;for(B="a".charCodeAt(0),w=10;w<36;++w)M[B++]=w;for(B="A".charCodeAt(0),w=10;w<36;++w)M[B++]=w;h.prototype.convert=function(t){return t.s<0||t.compareTo(this.m)>=0?t.mod(this.m):t},h.prototype.revert=function(t){return t},h.prototype.reduce=function(t){t.divRemTo(this.m,null,t)},h.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o),this.reduce(o)},h.prototype.sqrTo=function(t,i){t.squareTo(i),this.reduce(i)},n.prototype.convert=function(o){var r=i();return o.abs().dlShiftTo(this.m.t,r),r.divRemTo(this.m,null,r),o.s<0&&r.compareTo(t.ZERO)>0&&this.m.subTo(r,r),r},n.prototype.revert=function(t){var o=i();return t.copyTo(o),this.reduce(o),o},n.prototype.reduce=function(t){for(;t.t<=this.mt2;)t[t.t++]=0;for(var i=0;i<this.m.t;++i){var o=32767&t[i],r=o*this.mpl+((o*this.mph+(t[i]>>15)*this.mpl&this.um)<<15)&t.DM;for(t[o=i+this.m.t]+=this.m.am(0,r,t,i,0,this.m.t);t[o]>=t.DV;)t[o]-=t.DV,t[++o]++}t.clamp(),t.drShiftTo(this.m.t,t),t.compareTo(this.m)>=0&&t.subTo(this.m,t)},n.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o),this.reduce(o)},n.prototype.sqrTo=function(t,i){t.squareTo(i),this.reduce(i)},t.prototype.copyTo=function(t){for(var i=this.t-1;i>=0;--i)t[i]=this[i];t.t=this.t,t.s=this.s},t.prototype.fromInt=function(t){this.t=1,this.s=t<0?-1:0,t>0?this[0]=t:t<-1?this[0]=t+this.DV:this.t=0},t.prototype.fromString=function(i,o){var s;if(16==o)s=4;else if(8==o)s=3;else if(256==o)s=8;else if(2==o)s=1;else if(32==o)s=5;else{if(4!=o)return void this.fromRadix(i,o);s=2}this.t=0,this.s=0;for(var e=i.length,h=!1,n=0;--e>=0;){var f=8==s?255&i[e]:r(i,e);f<0?"-"==i.charAt(e)&&(h=!0):(h=!1,0==n?this[this.t++]=f:n+s>this.DB?(this[this.t-1]|=(f&(1<<this.DB-n)-1)<<n,this[this.t++]=f>>this.DB-n):this[this.t-1]|=f<<n,(n+=s)>=this.DB&&(n-=this.DB))}8==s&&0!=(128&i[0])&&(this.s=-1,n>0&&(this[this.t-1]|=(1<<this.DB-n)-1<<n)),this.clamp(),h&&t.ZERO.subTo(this,this)},t.prototype.clamp=function(){for(var t=this.s&this.DM;this.t>0&&this[this.t-1]==t;)--this.t},t.prototype.dlShiftTo=function(t,i){var o;for(o=this.t-1;o>=0;--o)i[o+t]=this[o];for(o=t-1;o>=0;--o)i[o]=0;i.t=this.t+t,i.s=this.s},t.prototype.drShiftTo=function(t,i){for(var o=t;o<this.t;++o)i[o-t]=this[o];i.t=Math.max(this.t-t,0),i.s=this.s},t.prototype.lShiftTo=function(t,i){var o,r=t%this.DB,s=this.DB-r,e=Math.floor(t/this.DB),h=this.s<<r&this.DM;for(o=this.t-1;o>=0;--o)i[o+e+1]=this[o]>>s|h,h=(this[o]&(1<<s)-1)<<r;for(o=e-1;o>=0;--o)i[o]=0;i[e]=h,i.t=this.t+e+1,i.s=this.s,i.clamp()},t.prototype.rShiftTo=function(t,i){i.s=this.s;var o=Math.floor(t/this.DB);if(o>=this.t)i.t=0;else{var r=t%this.DB,s=this.DB-r,e=(1<<r)-1;i[0]=this[o]>>r;for(var h=o+1;h<this.t;++h)i[h-o-1]|=(this[h]&e)<<s,i[h-o]=this[h]>>r;r>0&&(i[this.t-o-1]|=(this.s&e)<<s),i.t=this.t-o,i.clamp()}},t.prototype.subTo=function(t,i){for(var o=0,r=0,s=Math.min(t.t,this.t);o<s;)r+=this[o]-t[o],i[o++]=r&this.DM,r>>=this.DB;if(t.t<this.t){for(r-=t.s;o<this.t;)r+=this[o],i[o++]=r&this.DM,r>>=this.DB;r+=this.s}else{for(r+=this.s;o<t.t;)r-=t[o],i[o++]=r&this.DM,r>>=this.DB;r-=t.s}i.s=r<0?-1:0,r<-1?i[o++]=this.DV+r:r>0&&(i[o++]=r),i.t=o,i.clamp()},t.prototype.multiplyTo=function(i,o){var r=this.abs(),s=i.abs(),e=r.t;for(o.t=e+s.t;--e>=0;)o[e]=0;for(e=0;e<s.t;++e)o[e+r.t]=r.am(0,s[e],o,e,0,r.t);o.s=0,o.clamp(),this.s!=i.s&&t.ZERO.subTo(o,o)},t.prototype.squareTo=function(t){for(var i=this.abs(),o=t.t=2*i.t;--o>=0;)t[o]=0;for(o=0;o<i.t-1;++o){var r=i.am(o,i[o],t,2*o,0,1);(t[o+i.t]+=i.am(o+1,2*i[o],t,2*o+1,r,i.t-o-1))>=i.DV&&(t[o+i.t]-=i.DV,t[o+i.t+1]=1)}t.t>0&&(t[t.t-1]+=i.am(o,i[o],t,2*o,0,1)),t.s=0,t.clamp()},t.prototype.divRemTo=function(o,r,s){var h=o.abs();if(!(h.t<=0)){var n=this.abs();if(n.t<h.t)return null!=r&&r.fromInt(0),void(null!=s&&this.copyTo(s));null==s&&(s=i());var f=i(),u=this.s,p=o.s,a=this.DB-e(h[h.t-1]);a>0?(h.lShiftTo(a,f),n.lShiftTo(a,s)):(h.copyTo(f),n.copyTo(s));var c=f.t,m=f[c-1];if(0!=m){var l=m*(1<<this.F1)+(c>1?f[c-2]>>this.F2:0),v=this.FV/l,T=(1<<this.F1)/l,y=1<<this.F2,d=s.t,D=d-c,g=null==r?i():r;for(f.dlShiftTo(D,g),s.compareTo(g)>=0&&(s[s.t++]=1,s.subTo(g,s)),t.ONE.dlShiftTo(c,g),g.subTo(f,f);f.t<c;)f[f.t++]=0;for(;--D>=0;){var b=s[--d]==m?this.DM:Math.floor(s[d]*v+(s[d-1]+y)*T);if((s[d]+=f.am(0,b,s,D,0,c))<b)for(f.dlShiftTo(D,g),s.subTo(g,s);s[d]<--b;)s.subTo(g,s)}null!=r&&(s.drShiftTo(c,r),u!=p&&t.ZERO.subTo(r,r)),s.t=c,s.clamp(),a>0&&s.rShiftTo(a,s),u<0&&t.ZERO.subTo(s,s)}}},t.prototype.invDigit=function(){if(this.t<1)return 0;var t=this[0];if(0==(1&t))return 0;var i=3&t;return(i=(i=(i=(i=i*(2-(15&t)*i)&15)*(2-(255&t)*i)&255)*(2-((65535&t)*i&65535))&65535)*(2-t*i%this.DV)%this.DV)>0?this.DV-i:-i},t.prototype.isEven=function(){return 0==(this.t>0?1&this[0]:this.s)},t.prototype.exp=function(o,r){if(o>4294967295||o<1)return t.ONE;var s=i(),h=i(),n=r.convert(this),f=e(o)-1;for(n.copyTo(s);--f>=0;)if(r.sqrTo(s,h),(o&1<<f)>0)r.mulTo(h,n,s);else{var u=s;s=h,h=u}return r.revert(s)},t.prototype.toString=function(t){if(this.s<0)return"-"+this.negate().toString(t);var i;if(16==t)i=4;else if(8==t)i=3;else if(2==t)i=1;else if(32==t)i=5;else{if(4!=t)return this.toRadix(t);i=2}var r,s=(1<<i)-1,e=!1,h="",n=this.t,f=this.DB-n*this.DB%i;if(n-- >0)for(f<this.DB&&(r=this[n]>>f)>0&&(e=!0,h=o(r));n>=0;)f<i?(r=(this[n]&(1<<f)-1)<<i-f,r|=this[--n]>>(f+=this.DB-i)):(r=this[n]>>(f-=i)&s,f<=0&&(f+=this.DB,--n)),r>0&&(e=!0),e&&(h+=o(r));return e?h:"0"},t.prototype.negate=function(){var o=i();return t.ZERO.subTo(this,o),o},t.prototype.abs=function(){return this.s<0?this.negate():this},t.prototype.compareTo=function(t){var i=this.s-t.s;if(0!=i)return i;var o=this.t;if(0!=(i=o-t.t))return this.s<0?-i:i;for(;--o>=0;)if(0!=(i=this[o]-t[o]))return i;return 0},t.prototype.bitLength=function(){return this.t<=0?0:this.DB*(this.t-1)+e(this[this.t-1]^this.s&this.DM)},t.prototype.mod=function(o){var r=i();return this.abs().divRemTo(o,null,r),this.s<0&&r.compareTo(t.ZERO)>0&&o.subTo(r,r),r},t.prototype.modPowInt=function(t,i){var o;return o=t<256||i.isEven()?new h(i):new n(i),this.exp(t,o)},t.ZERO=s(0),t.ONE=s(1),l.prototype.convert=v,l.prototype.revert=v,l.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o)},l.prototype.sqrTo=function(t,i){t.squareTo(i)},T.prototype.convert=function(t){if(t.s<0||t.t>2*this.m.t)return t.mod(this.m);if(t.compareTo(this.m)<0)return t;var o=i();return t.copyTo(o),this.reduce(o),o},T.prototype.revert=function(t){return t},T.prototype.reduce=function(t){for(t.drShiftTo(this.m.t-1,this.r2),t.t>this.m.t+1&&(t.t=this.m.t+1,t.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);t.compareTo(this.r2)<0;)t.dAddOffset(1,this.m.t+1);for(t.subTo(this.r2,t);t.compareTo(this.m)>=0;)t.subTo(this.m,t)},T.prototype.mulTo=function(t,i,o){t.multiplyTo(i,o),this.reduce(o)},T.prototype.sqrTo=function(t,i){t.squareTo(i),this.reduce(i)};var E,R,O,A=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],V=(1<<26)/A[A.length-1];if(t.prototype.chunkSize=function(t){return Math.floor(Math.LN2*this.DB/Math.log(t))},t.prototype.toRadix=function(t){if(null==t&&(t=10),0==this.signum()||t<2||t>36)return"0";var o=this.chunkSize(t),r=Math.pow(t,o),e=s(r),h=i(),n=i(),f="";for(this.divRemTo(e,h,n);h.signum()>0;)f=(r+n.intValue()).toString(t).substr(1)+f,h.divRemTo(e,h,n);return n.intValue().toString(t)+f},t.prototype.fromRadix=function(i,o){this.fromInt(0),null==o&&(o=10);for(var s=this.chunkSize(o),e=Math.pow(o,s),h=!1,n=0,f=0,u=0;u<i.length;++u){var p=r(i,u);p<0?"-"==i.charAt(u)&&0==this.signum()&&(h=!0):(f=o*f+p,++n>=s&&(this.dMultiply(e),this.dAddOffset(f,0),n=0,f=0))}n>0&&(this.dMultiply(Math.pow(o,n)),this.dAddOffset(f,0)),h&&t.ZERO.subTo(this,this)},t.prototype.fromNumber=function(i,o,r){if("number"==typeof o)if(i<2)this.fromInt(1);else for(this.fromNumber(i,r),this.testBit(i-1)||this.bitwiseTo(t.ONE.shiftLeft(i-1),u,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(o);)this.dAddOffset(2,0),this.bitLength()>i&&this.subTo(t.ONE.shiftLeft(i-1),this);else{var s=new Array,e=7&i;s.length=1+(i>>3),o.nextBytes(s),e>0?s[0]&=(1<<e)-1:s[0]=0,this.fromString(s,256)}},t.prototype.bitwiseTo=function(t,i,o){var r,s,e=Math.min(t.t,this.t);for(r=0;r<e;++r)o[r]=i(this[r],t[r]);if(t.t<this.t){for(s=t.s&this.DM,r=e;r<this.t;++r)o[r]=i(this[r],s);o.t=this.t}else{for(s=this.s&this.DM,r=e;r<t.t;++r)o[r]=i(s,t[r]);o.t=t.t}o.s=i(this.s,t.s),o.clamp()},t.prototype.changeBit=function(i,o){var r=t.ONE.shiftLeft(i);return this.bitwiseTo(r,o,r),r},t.prototype.addTo=function(t,i){for(var o=0,r=0,s=Math.min(t.t,this.t);o<s;)r+=this[o]+t[o],i[o++]=r&this.DM,r>>=this.DB;if(t.t<this.t){for(r+=t.s;o<this.t;)r+=this[o],i[o++]=r&this.DM,r>>=this.DB;r+=this.s}else{for(r+=this.s;o<t.t;)r+=t[o],i[o++]=r&this.DM,r>>=this.DB;r+=t.s}i.s=r<0?-1:0,r>0?i[o++]=r:r<-1&&(i[o++]=this.DV+r),i.t=o,i.clamp()},t.prototype.dMultiply=function(t){this[this.t]=this.am(0,t-1,this,0,0,this.t),++this.t,this.clamp()},t.prototype.dAddOffset=function(t,i){if(0!=t){for(;this.t<=i;)this[this.t++]=0;for(this[i]+=t;this[i]>=this.DV;)this[i]-=this.DV,++i>=this.t&&(this[this.t++]=0),++this[i]}},t.prototype.multiplyLowerTo=function(t,i,o){var r,s=Math.min(this.t+t.t,i);for(o.s=0,o.t=s;s>0;)o[--s]=0;for(r=o.t-this.t;s<r;++s)o[s+this.t]=this.am(0,t[s],o,s,0,this.t);for(r=Math.min(t.t,i);s<r;++s)this.am(0,t[s],o,s,0,i-s);o.clamp()},t.prototype.multiplyUpperTo=function(t,i,o){--i;var r=o.t=this.t+t.t-i;for(o.s=0;--r>=0;)o[r]=0;for(r=Math.max(i-this.t,0);r<t.t;++r)o[this.t+r-i]=this.am(i-r,t[r],o,0,0,this.t+r-i);o.clamp(),o.drShiftTo(1,o)},t.prototype.modInt=function(t){if(t<=0)return 0;var i=this.DV%t,o=this.s<0?t-1:0;if(this.t>0)if(0==i)o=this[0]%t;else for(var r=this.t-1;r>=0;--r)o=(i*o+this[r])%t;return o},t.prototype.millerRabin=function(o){var r=this.subtract(t.ONE),s=r.getLowestSetBit();if(s<=0)return!1;var e=r.shiftRight(s);(o=o+1>>1)>A.length&&(o=A.length);for(var h=i(),n=0;n<o;++n){h.fromInt(A[Math.floor(Math.random()*A.length)]);var f=h.modPow(e,this);if(0!=f.compareTo(t.ONE)&&0!=f.compareTo(r)){for(var u=1;u++<s&&0!=f.compareTo(r);)if(0==(f=f.modPowInt(2,this)).compareTo(t.ONE))return!1;if(0!=f.compareTo(r))return!1}}return!0},t.prototype.clone=function(){var t=i();return this.copyTo(t),t},t.prototype.intValue=function(){if(this.s<0){if(1==this.t)return this[0]-this.DV;if(0==this.t)return-1}else{if(1==this.t)return this[0];if(0==this.t)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]},t.prototype.byteValue=function(){return 0==this.t?this.s:this[0]<<24>>24},t.prototype.shortValue=function(){return 0==this.t?this.s:this[0]<<16>>16},t.prototype.signum=function(){return this.s<0?-1:this.t<=0||1==this.t&&this[0]<=0?0:1},t.prototype.toByteArray=function(){var t=this.t,i=new Array;i[0]=this.s;var o,r=this.DB-t*this.DB%8,s=0;if(t-- >0)for(r<this.DB&&(o=this[t]>>r)!=(this.s&this.DM)>>r&&(i[s++]=o|this.s<<this.DB-r);t>=0;)r<8?(o=(this[t]&(1<<r)-1)<<8-r,o|=this[--t]>>(r+=this.DB-8)):(o=this[t]>>(r-=8)&255,r<=0&&(r+=this.DB,--t)),0!=(128&o)&&(o|=-256),0==s&&(128&this.s)!=(128&o)&&++s,(s>0||o!=this.s)&&(i[s++]=o);return i},t.prototype.equals=function(t){return 0==this.compareTo(t)},t.prototype.min=function(t){return this.compareTo(t)<0?this:t},t.prototype.max=function(t){return this.compareTo(t)>0?this:t},t.prototype.and=function(t){var o=i();return this.bitwiseTo(t,f,o),o},t.prototype.or=function(t){var o=i();return this.bitwiseTo(t,u,o),o},t.prototype.xor=function(t){var o=i();return this.bitwiseTo(t,p,o),o},t.prototype.andNot=function(t){var o=i();return this.bitwiseTo(t,a,o),o},t.prototype.not=function(){for(var t=i(),o=0;o<this.t;++o)t[o]=this.DM&~this[o];return t.t=this.t,t.s=~this.s,t},t.prototype.shiftLeft=function(t){var o=i();return t<0?this.rShiftTo(-t,o):this.lShiftTo(t,o),o},t.prototype.shiftRight=function(t){var o=i();return t<0?this.lShiftTo(-t,o):this.rShiftTo(t,o),o},t.prototype.getLowestSetBit=function(){for(var t=0;t<this.t;++t)if(0!=this[t])return t*this.DB+c(this[t]);return this.s<0?this.t*this.DB:-1},t.prototype.bitCount=function(){for(var t=0,i=this.s&this.DM,o=0;o<this.t;++o)t+=m(this[o]^i);return t},t.prototype.testBit=function(t){var i=Math.floor(t/this.DB);return i>=this.t?0!=this.s:0!=(this[i]&1<<t%this.DB)},t.prototype.setBit=function(t){return this.changeBit(t,u)},t.prototype.clearBit=function(t){return this.changeBit(t,a)},t.prototype.flipBit=function(t){return this.changeBit(t,p)},t.prototype.add=function(t){var o=i();return this.addTo(t,o),o},t.prototype.subtract=function(t){var o=i();return this.subTo(t,o),o},t.prototype.multiply=function(t){var o=i();return this.multiplyTo(t,o),o},t.prototype.divide=function(t){var o=i();return this.divRemTo(t,o,null),o},t.prototype.remainder=function(t){var o=i();return this.divRemTo(t,null,o),o},t.prototype.divideAndRemainder=function(t){var o=i(),r=i();return this.divRemTo(t,o,r),new Array(o,r)},t.prototype.modPow=function(t,o){var r,f,u=t.bitLength(),p=s(1);if(u<=0)return p;r=u<18?1:u<48?3:u<144?4:u<768?5:6,f=u<8?new h(o):o.isEven()?new T(o):new n(o);var a=new Array,c=3,m=r-1,l=(1<<r)-1;if(a[1]=f.convert(this),r>1){var v=i();for(f.sqrTo(a[1],v);c<=l;)a[c]=i(),f.mulTo(v,a[c-2],a[c]),c+=2}var y,d,D=t.t-1,g=!0,b=i();for(u=e(t[D])-1;D>=0;){for(u>=m?y=t[D]>>u-m&l:(y=(t[D]&(1<<u+1)-1)<<m-u,D>0&&(y|=t[D-1]>>this.DB+u-m)),c=r;0==(1&y);)y>>=1,--c;if((u-=c)<0&&(u+=this.DB,--D),g)a[y].copyTo(p),g=!1;else{for(;c>1;)f.sqrTo(p,b),f.sqrTo(b,p),c-=2;c>0?f.sqrTo(p,b):(d=p,p=b,b=d),f.mulTo(b,a[y],p)}for(;D>=0&&0==(t[D]&1<<u);)f.sqrTo(p,b),d=p,p=b,b=d,--u<0&&(u=this.DB-1,--D)}return f.revert(p)},t.prototype.modInverse=function(i){var o=i.isEven();if(this.isEven()&&o||0==i.signum())return t.ZERO;for(var r=i.clone(),e=this.clone(),h=s(1),n=s(0),f=s(0),u=s(1);0!=r.signum();){for(;r.isEven();)r.rShiftTo(1,r),o?(h.isEven()&&n.isEven()||(h.addTo(this,h),n.subTo(i,n)),h.rShiftTo(1,h)):n.isEven()||n.subTo(i,n),n.rShiftTo(1,n);for(;e.isEven();)e.rShiftTo(1,e),o?(f.isEven()&&u.isEven()||(f.addTo(this,f),u.subTo(i,u)),f.rShiftTo(1,f)):u.isEven()||u.subTo(i,u),u.rShiftTo(1,u);r.compareTo(e)>=0?(r.subTo(e,r),o&&h.subTo(f,h),n.subTo(u,n)):(e.subTo(r,e),o&&f.subTo(h,f),u.subTo(n,u))}return 0!=e.compareTo(t.ONE)?t.ZERO:u.compareTo(i)>=0?u.subtract(i):u.signum()<0?(u.addTo(i,u),u.signum()<0?u.add(i):u):u},t.prototype.pow=function(t){return this.exp(t,new l)},t.prototype.gcd=function(t){var i=this.s<0?this.negate():this.clone(),o=t.s<0?t.negate():t.clone();if(i.compareTo(o)<0){var r=i;i=o,o=r}var s=i.getLowestSetBit(),e=o.getLowestSetBit();if(e<0)return i;for(s<e&&(e=s),e>0&&(i.rShiftTo(e,i),o.rShiftTo(e,o));i.signum()>0;)(s=i.getLowestSetBit())>0&&i.rShiftTo(s,i),(s=o.getLowestSetBit())>0&&o.rShiftTo(s,o),i.compareTo(o)>=0?(i.subTo(o,i),i.rShiftTo(1,i)):(o.subTo(i,o),o.rShiftTo(1,o));return e>0&&o.lShiftTo(e,o),o},t.prototype.isProbablePrime=function(t){var i,o=this.abs();if(1==o.t&&o[0]<=A[A.length-1]){for(i=0;i<A.length;++i)if(o[0]==A[i])return!0;return!1}if(o.isEven())return!1;for(i=1;i<A.length;){for(var r=A[i],s=i+1;s<A.length&&r<V;)r*=A[s++];for(r=o.modInt(r);i<s;)if(r%A[i++]==0)return!1}return o.millerRabin(t)},t.prototype.square=function(){var t=i();return this.squareTo(t),t},t.prototype.Barrett=T,null==R){var q;if(R=new Array,O=0,"undefined"!=typeof window&&window.crypto)if(window.crypto.getRandomValues){var N=new Uint8Array(32);for(window.crypto.getRandomValues(N),q=0;q<32;++q)R[O++]=N[q]}else if("Netscape"==navigator.appName&&navigator.appVersion<"5"){var x=window.crypto.random(32);for(q=0;q<x.length;++q)R[O++]=255&x.charCodeAt(q)}for(;O<L;)q=Math.floor(65536*Math.random()),R[O++]=q>>>8,R[O++]=255&q;O=0,y()}D.prototype.nextBytes=function(t){var i;for(i=0;i<t.length;++i)t[i]=d()},g.prototype.init=function(t){var i,o,r;for(i=0;i<256;++i)this.S[i]=i;for(o=0,i=0;i<256;++i)o=o+this.S[i]+t[i%t.length]&255,r=this.S[i],this.S[i]=this.S[o],this.S[o]=r;this.i=0,this.j=0},g.prototype.next=function(){var t;return this.i=this.i+1&255,this.j=this.j+this.S[this.i]&255,t=this.S[this.i],this.S[this.i]=this.S[this.j],this.S[this.j]=t,this.S[t+this.S[this.i]&255]};var L=256;t.SecureRandom=D,t.BigInteger=t,"undefined"!=typeof exports?exports=module.exports=t:(this.BigInteger=t,this.SecureRandom=D)}).call(void 0)}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/jsbn.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/sm3.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function r(r,n){for(var t=[],e=~~(n/8),o=n%8,u=0,i=r.length;u<i;u++)t[u]=(r[(u+e)%i]<<o&255)+(r[(u+e+1)%i]>>>8-o&255);return t}function n(r,n){for(var t=[],e=r.length-1;e>=0;e--)t[e]=255&(r[e]^n[e]);return t}function t(r,n){for(var t=[],e=r.length-1;e>=0;e--)t[e]=r[e]&n[e]&255;return t}function e(r,n){for(var t=[],e=r.length-1;e>=0;e--)t[e]=255&(r[e]|n[e]);return t}function o(r,n){for(var t=[],e=0,o=r.length-1;o>=0;o--){var u=r[o]+n[o]+e;u>255?(e=1,t[o]=255&u):(e=0,t[o]=255&u)}return t}function u(t){return n(n(t,r(t,9)),r(t,17))}function i(t){return n(n(t,r(t,15)),r(t,23))}function c(r,o,u,i){return i>=0&&i<=15?n(n(r,o),u):e(e(t(r,o),t(r,u)),t(o,u))}function f(r,o,u,i){return i>=0&&i<=15?n(n(r,o),u):e(t(r,o),t(function(r){for(var n=[],t=r.length-1;t>=0;t--)n[t]=255&~r[t];return n}(r),u))}function a(t,e){for(var a=[],l=[],v=0;v<16;v++){var s=4*v;a.push(e.slice(s,s+4))}for(var h=16;h<68;h++)a.push(n(n(i(n(n(a[h-16],a[h-9]),r(a[h-3],15))),r(a[h-13],7)),a[h-6]));for(var g=0;g<64;g++)l.push(n(a[g],a[g+4]));for(var p=[121,204,69,25],d=[122,135,157,138],b=t.slice(0,4),I=t.slice(4,8),m=t.slice(8,12),w=t.slice(12,16),x=t.slice(16,20),y=t.slice(20,24),A=t.slice(24,28),S=t.slice(28,32),j=void 0,k=void 0,q=void 0,z=void 0,B=0;B<64;B++){var C=B>=0&&B<=15?p:d;k=n(j=r(o(o(r(b,12),x),r(C,B)),7),r(b,12)),q=o(o(o(c(b,I,m,B),w),k),l[B]),z=o(o(o(f(x,y,A,B),S),j),a[B]),w=m,m=r(I,9),I=b,b=q,S=A,A=r(y,19),y=x,x=u(z)}return n([].concat(b,I,m,w,x,y,A,S),t)}module.exports=function(r){var n=8*r.length,t=n%512;t=t>=448?512-t%448-1:448-t-1;for(var e=new Array((t-7)/8),o=0,u=e.length;o<u;o++)e[o]=0;var i=[];n=n.toString(2);for(var c=7;c>=0;c--)if(n.length>8){var f=n.length-8;i[c]=parseInt(n.substr(f),2),n=n.substr(0,f)}else n.length>0?(i[c]=parseInt(n,2),n=""):i[c]=0;for(var l=[].concat(r,[128],e,i),v=l.length/64,s=[115,128,22,111,73,20,178,185,23,36,66,215,218,138,6,0,169,111,48,188,22,49,56,170,227,141,238,77,176,251,14,78],h=0;h<v;h++){var g=64*h;s=a(s,l.slice(g,g+64))}return s}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/sm3.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/sm2/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function F(){var F=new n("FFFFFFFEFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF00000000FFFFFFFFFFFFFFFF",16),e=new n("FFFFFFFEFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF00000000FFFFFFFFFFFFFFFC",16),r=new n("28E9FA9E9D9F5E344D5A9E4BCF6509A7F39789F515AB8F92DDBCBD414D940E93",16),t=new o(F,e,r);return{curve:t,G:t.decodePointHex("0432C4AE2C1F1981195F9904466A39C9948FE30BBFF2660BE1715A4589334C74C7BC3736A2F4F6779C59BDCEE36B692153D0A9877CC62A474002DF32E52139F0A0"),n:new n("FFFFFFFEFFFFFFFFFFFFFFFFFFFFFFFF7203DF6B21C6052B53BBF40939D54123",16)}}function e(F,e){return F.length>=e?F:new Array(e-F.length+1).join("0")+F}var r=require("./jsbn"),n=r.BigInteger,t=r.SecureRandom,o=require("./ec").ECCurveFp,a=new t,u=F(),i=u.curve,c=u.G,g=u.n;module.exports={getGlobalCurve:function(){return i},generateEcparam:F,generateKeyPairHex:function(F,r,t){var o=(F?new n(F,r,t):new n(g.bitLength(),a)).mod(g.subtract(n.ONE)).add(n.ONE),u=e(o.toString(16),64),i=c.multiply(o);return{privateKey:u,publicKey:"04"+e(i.getX().toBigInteger().toString(16),64)+e(i.getY().toBigInteger().toString(16),64)}},utf8ToHex:function(F){for(var e=(F=unescape(encodeURIComponent(F))).length,r=[],n=0;n<e;n++)r[n>>>2]|=(255&F.charCodeAt(n))<<24-n%4*8;for(var t=[],o=0;o<e;o++){var a=r[o>>>2]>>>24-o%4*8&255;t.push((a>>>4).toString(16)),t.push((15&a).toString(16))}return t.join("")},leftPad:e,arrayToHex:function(F){return F.map((function(F){return 1===(F=F.toString(16)).length?"0"+F:F})).join("")},arrayToUtf8:function(F){for(var e=[],r=0,n=0;n<2*F.length;n+=2)e[n>>>3]|=parseInt(F[r],10)<<24-n%8*4,r++;try{for(var t=[],o=0;o<F.length;o++){var a=e[o>>>2]>>>24-o%4*8&255;t.push(String.fromCharCode(a))}return decodeURIComponent(escape(t.join("")))}catch(F){throw new Error("Malformed UTF-8 data")}},hexToArray:function(F){var r=[],n=F.length;n%2!=0&&(F=e(F,n+1)),n=F.length;for(var t=0;t<n;t+=2)r.push(parseInt(F.substr(t,2),16));return r},verifyPublicKey:function(F){var e=i.decodePointHex(F);if(!e)return!1;var r=e.getX();return e.getY().square().equals(r.multiply(r.square()).add(r.multiply(i.a)).add(i.b))}}}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/sm2/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/common/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},r=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),o=e(require("./constants")),i=e(require("./env")),a=function(){function e(){!function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}(this,e)}return r(e,[{key:"getProp",value:function(e,t,n){var r=null==e?void 0:this.getItem(e,t);return void 0===r?n:r}},{key:"getItem",value:function(e,t){for(var n=t.length,r=0;null!=e&&r<n;)e=e[t[r++]];return r&&r===n?e:void 0}},{key:"isObject",value:function(e){return null!==e&&"object"===(void 0===e?"undefined":n(e))}},{key:"isValidObject",value:function(e){return this.isObject(e)&&void 0!==e&&Object.keys(e).length>0}},{key:"formatError",value:function(e){return e&&this.isObject(e)?t({name:e.name||"",message:e.message||""},e):{raw_error:e}}},{key:"stringify",value:function(e){return Object.keys(e).map((function(t){return t+"="+encodeURIComponent(e[t]||"")})).join("&")}},{key:"urlParse",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t={},n=e.indexOf("?"),r=e.substr(n+1);if(-1!=n){var o=r.split("&"),i=!0,a=!1,u=void 0;try{for(var l,f=o[Symbol.iterator]();!(i=(l=f.next()).done);i=!0){var s=l.value,c=s.split("=");t[c[0]]=c[1]}}catch(e){a=!0,u=e}finally{try{!i&&f.return&&f.return()}finally{if(a)throw u}}}return t}},{key:"compareVersion",value:function(e,t){if(e===t||!e||!t)return 0;for(var n=e.split("."),r=t.split("."),o=n.length,i=r.length,a=0,u=Math.min(o,i);a<u;a++){var l=parseInt(n[a]),f=parseInt(r[a]);if(isNaN(l)&&(l=0),isNaN(f)&&(f=0),l!==f)return l>f?1:-1}return o>i?1:o<i?-1:0}},{key:"getOrigin",value:function(e){var t="https://npay.meituan.com";return(e=e||i.default.envRuntime)===o.default.ENV_RUNTIME.test?t="http://"+(i.default.swimlane?i.default.swimlane+"-sl-":"")+"stable.pay.test.sankuai.com":e===o.default.ENV_RUNTIME.staging&&(t="https://stable-pay.st.meituan.com"),t}},{key:"atob",value:function(e){for(var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",n="",r=0,o=void 0,i=void 0,a=void 0,u=void 0,l=void 0,f=void 0;r<e.length;)o=t.indexOf(e.charAt(r++))<<2|(u=t.indexOf(e.charAt(r++)))>>4,i=(15&u)<<4|(l=t.indexOf(e.charAt(r++)))>>2,a=(3&l)<<6|(f=t.indexOf(e.charAt(r++))),n+=String.fromCharCode(o),64!=l&&(n+=String.fromCharCode(i)),64!=f&&(n+=String.fromCharCode(a));return n}}]),e}();exports.default=new a}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/common/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/pages/cashier/components/countdown-class/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var e=function(){function t(t,e){for(var o=0;o<e.length;o++){var n=e[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,n.key,n)}}return function(e,o,n){return o&&t(e.prototype,o),n&&t(e,n),e}}(),o=function(){function o(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(){},a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:function(){};t(this,o),this.totalTime=0,this.startTime=0,this.countdownTimer=0,this.totalTime=1e3*(n-e),this.startTime=Date.now(),this.timeoutCallback=i,this.countCallback=a,this.init()}return e(o,[{key:"init",value:function(){this.clock(0)}},{key:"clock",value:function(t){var e=this;this.countdownTimer=setTimeout((function(){var t=Date.now()-e.startTime,o=e.totalTime-t;if(o<=0)e.timeoutCallback();else{e.countCallback(e.getText(o));var n=1e3-t%1e3;e.clock(n)}}),t)}},{key:"getText",value:function(t){var e=t;e/=1e3;var o=Math.floor(e%60),n=Math.floor(e/60%60),i=Math.floor(e/3600%60),a=""+Math.floor(i/10)+Math.floor(i%10)+":";return""+(i>0?a:"")+Math.floor(n/10)+n%10+":"+Math.floor(o/10)+o%10}},{key:"clearTimer",value:function(){clearTimeout(this.countdownTimer)}}]),o}();exports.default=o}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/pages/cashier/components/countdown-class/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/pages/cashier/components/ecny-pay-class/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var r=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}return e},t=function(){function e(e,r){for(var t=0;t<r.length;t++){var n=r[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(r,t,n){return t&&e(r.prototype,t),n&&e(r,n),r}}(),n=require("../../../../business/encrypt"),a=e(require("../../../../common/ajax")),i=e(require("../../../../common/env")),o=e(require("../../../../common/constants")),u=e(require("../../../../common/util")),c=o.default.VERIFY_PARAMS,f=function(){function e(){(function(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")})(this,e),this.payFail=function(){},this.paySuccess=function(){}}return t(e,[{key:"startPay",value:function(e,t,o){var f=this;this.paySuccess=t,this.payFail=o;var s=(0,n.encrypt)(e);(0,a.default)(u.default.getOrigin()+"/qdbverify/publicverify",r({},i.default.commonParams,i.default.staticData,s,{orderNo:i.default.orderNo,verify_type:c.verify_type,verifyNo:c.verifyNo,scene:c.scene,partnerid:c.partnerid,risk_partnerid:c.risk_partnerid})).then((function(e){f.paySuccess(e)})).catch((function(e){f.payFail(e)}))}}]),e}();exports.default=new f}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/pages/cashier/components/ecny-pay-class/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/pages/cashier/components/mt-pay-class/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var a=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r])}return t},e=function(){function t(t,a){for(var e=0;e<a.length;e++){var r=a[e];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(a,e,r){return e&&t(a.prototype,e),r&&t(a,r),a}}(),r=t(require("../../../../common/mitt")),s=t(require("../../../../common/ajax")),n=t(require("../../../../common/env")),o=t(require("../../../../common/util")),i=require("../../../../business/encrypt"),u=require("../../../../common/monitor"),c=t(require("../../../../common/constants")),l=require("../../../../business/common-callback"),y=c.default.SHOW_MTPAY_PASSWORD_VERIFY_EVENT,h=c.default.CREDIT_PAY,f=c.default.VERIFY_TYPE,m=function(){function t(){(function(t,a){if(!(t instanceof a))throw new TypeError("Cannot call a class as a function")})(this,t),this.startPayParams={},this.cashierType="wallet",this.resetThrottle=function(){},this.paySuccess=function(){},this.startPaySuccessCallback=function(){},this.startPayFailCallback=function(){}}return e(t,[{key:"setCashierType",value:function(t){this.cashierType=t}},{key:"getMTPayCommonParams",value:function(){return a({},n.default.commonParams,n.default.staticData,{tradeno:n.default.tradeno,pay_token:n.default.payToken})}},{key:"setStartPayParams",value:function(t){var e=this.startPayParams;this.startPayParams=a({},this.getMTPayCommonParams(),e,t)}},{key:"resetStartPayParams",value:function(){this.startPayParams={}}},{key:"initMTPay",value:function(t,a,e){this.resetThrottle=e,this.paySuccess=a,this.resetStartPayParams(),this.gohellopay(t)}},{key:"gohellopay",value:function(t){var e=this,r=a({},this.getMTPayCommonParams(),{cashier_type:this.cashierType},t),i=o.default.getOrigin()+"/cashier/gohellopay";n.default.payMemberId&&(i=i+"?member_id="+n.default.payMemberId),(0,s.default)(i,r).then((function(t){e.handleGohellopayResponse(t)})).catch((function(t){(0,l.handleCommonError)(t),e.resetThrottle()}))}},{key:"handleGohellopayResponse",value:function(t){var a=t.pay_type,e={};try{e=JSON.parse(o.default.atob(t.url))}catch(a){(0,u.reportDetailJsError)("收银台 gohellopay JSON.parse 转换失败",{error:o.default.formatError(a),url:t.url},"error")}var r=e.submit_url||e.launch_url;switch(delete e.submit_url,delete e.launch_url,this.setStartPayParams(e),a){case h:this.creditPay(r)}}},{key:"creditPay",value:function(t){"/qdbdisplay/cashdesk"!==t&&"/qdbpay/directpay"!==t&&(0,u.reportDetailJsError)("[异常流程节点]月付支付后端下发异常验证"),this.startPay(t)}},{key:"startPay",value:function(t,e){var r=this,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:function(){},u=arguments.length>3&&void 0!==arguments[3]?arguments[3]:function(){};this.startPayFailCallback=u,this.startPaySuccessCallback=n;var c=this.startPayParams.verify_type,y=this.startPayParams.loading_text,h=o.default.getOrigin()+t,m=(0,i.encrypt)(a({},this.startPayParams,e));(0,s.default)(h,m).then((function(t){c===f.dynamicNoPassword&&y?r.toastLoadingText(y).then((function(){r.handleStartPayResponse(t)})):r.handleStartPayResponse(t)})).catch((function(t){"965001"!==t.code&&(0,l.handleCommonError)(t),r.startPayFailCallback(t),r.resetThrottle()}))}},{key:"handleStartPayResponse",value:function(t){if(t&&t.is_payed)return this.startPaySuccessCallback(),void this.paySuccess(t);t&&(t.outer_params||t.attach_params)&&(this.setStartPayParams(t.outer_params),this.setStartPayParams(t.attach_params)),t&&t.cashdesk_info&&(t.cashdesk_info.verify_type===f.password||t.cashdesk_info.verify_type===f.dynamicNoPassword)&&(this.resetThrottle(),r.default.emit(y,{show:!0,cashdeskInfo:t.cashdesk_info}))}},{key:"toastLoadingText",value:function(t){return new Promise((function(a,e){wx.showToast({icon:"none",title:t,complete:function(){setTimeout(a,1200)}})}))}}]),t}();exports.default=new m}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/pages/cashier/components/mt-pay-class/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/pages/cashier/components/suspend-menu/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=t(require("../../../../common/mitt")),n=t(require("../../../../common/constants"));Component({properties:{title:{type:String}},methods:{hideSuspend:function(){e.default.emit(n.default.ON_HIDE_EVENT)}}})}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/pages/cashier/components/suspend-menu/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-pay/pages/debug/@fdfe/mp-cashier/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:500;setTimeout((function(){w&&(w=!1)}),e)}function a(e){m(g),T.financePay.callbackSDKPay(_.success,e),"navigateBack"!==o.queryUrlParams.callback_type&&r(o.queryUrlParams.callback_path)}function r(e){var a=!o.queryUrlParams.root_path;console.log("url::",e),wx.navigateTo({url:e,success:function(){},fail:function(e){p("[sdk]navigateTo fail",{error:e},"error")}},a)}function t(e){return Object.keys(e).map((function(a){return a+"="+encodeURIComponent(e[a]||"")})).join("&")}var n=Object.assign||function(e){for(var a=1;a<arguments.length;a++){var r=arguments[a];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t])}return e},s=function(){function e(e,a){for(var r=0;r<a.length;r++){var t=a[r];t.enumerable=t.enumerable||!1,t.configurable=!0,"value"in t&&(t.writable=!0),Object.defineProperty(e,t.key,t)}}return function(a,r,t){return r&&e(a.prototype,r),t&&e(a,t),a}}(),o=new(function(){function e(){(function(e,a){if(!(e instanceof a))throw new TypeError("Cannot call a class as a function")})(this,e),this.tradeno="",this.payToken="",this.envRuntime="",this.swimlane="",this.orderNo="",this.verifyToken="",this.promotion={},this.tmplIds=[],this.payResultInfo=[],this.subscribeMessage={},this.isSameMiniprogram=!1,this.payMemberId={},this.fromSDK="0",this.staticData={nb_platform:"touch",nb_platform_risk:"touch",nb_container:"miniprogram",nb_source:"miniprogram",nb_app:"weixin"},this.merchantQueryParams={callbackAppId:"",callbackPath:"",from:"",extParam:"",callbackType:"redirectTo",h5Scheme:"/index/pages/h5/h5?weburl=",rootPath:""},this.commonParams={app:"weixin",source:"miniprogram",token:"",userid:"",openid:"",app_id:"",nb_appversion:"0.0.0",nb_uuid:"empty_miniprogram",nb_location:"0_0",nb_ci:0,wxSDKVersion:"",pay_success_url:"https://i.meituan.com?placeholder=financepay",nb_version:"6.2.0",sdkVersion:"4.1.0",outer_business_data:""},this.queryUrlParams={}}return s(e,[{key:"setTradeNo",value:function(e){this.tradeno=e}},{key:"setCommonParams",value:function(e){this.commonParams=n({},this.commonParams,e)}},{key:"setQueryUrlParams",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.queryUrlParams=e}},{key:"setEnvRuntime",value:function(e){this.envRuntime=e}},{key:"setOrderNo",value:function(e){this.orderNo=e}},{key:"setPayToken",value:function(e){this.payToken=e}},{key:"setVerifyToken",value:function(e){this.verifyToken=e}},{key:"setTmplIds",value:function(e){this.tmplIds=e}},{key:"setPromotion",value:function(e){this.promotion=e}},{key:"setPayResultInfo",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};this.payResultInfo={payResultStatus:e,resultSouceType:a,errorMessage:r}}},{key:"setSubscribeMessage",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.subscribeMessage=e}},{key:"setIsSameMiniprogram",value:function(e){this.isSameMiniprogram=e}},{key:"setPayMemberId",value:function(e){this.payMemberId=e}},{key:"setFromSDK",value:function(e){this.fromSDK=e}},{key:"setMerchantQueryParams",value:function(e){this.merchantQueryParams=n({},this.merchantQueryParams,e)}},{key:"setSwimlane",value:function(e){this.swimlane=e}}]),e}()),c=void 0,i=void 0,u=function(){return{tradeno:o.tradeno,from:o.merchantQueryParams.from,app_id:o.merchantQueryParams.callbackAppId,app:o.staticData.nb_app,source:o.staticData.nb_source,userid:o.commonParams.userid,nbVersion:o.commonParams.nb_version,sdkVersion:o.commonParams.sdkVersion}},l=function(e){i&&i.error.pushError(e,!0)},p=function(e,a){!function(e,a,r,t){try{delete a.app,l({content:""+JSON.stringify(a),category:"jsError",sec_category:e,level:t})}catch(e){try{l({content:""+e.stack,category:"jsError",sec_category:"monitor reportDetailError 函数出现异常",level:"error"})}catch(e){}}}(e,a,0,arguments.length>2&&void 0!==arguments[2]?arguments[2]:"info")},d=function(e,a,r){var t=e,n=null;return function(){var e=this,a=arguments;clearTimeout(n),n=setTimeout((function(){t.apply(e,a)}),1e3)}}((function(){c.report(),c.clearMetric()})),m=function(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1;c||(c=i&&i.newMetric()),c&&"string"==typeof e&&(c.setTags(n({},u(),a)),c.setMetric(e,r),d())},f={test:"test",staging:"staging",production:"production"},y=function(e){return p("[initalize]business params "+(function(){var e=getCurrentPages();return e[e.length-1].route}()||""),{options:e}),e.sdkVersion?e:function(e){var a={};return Object.keys(e).forEach((function(r){a[r]=decodeURIComponent(e[r])})),a}(e)},h=function(e){(function(e){var a=(e.app||getApp()).globalData.userId,r=y(e),t=r.tradeno,n=void 0===t?"":t,s=r.from,c=r.callback_app_id;o.setQueryUrlParams(r),o.setTradeNo(n),o.setCommonParams({tradeno:n||"",from:s,userid:a,app_id:c})})(e),function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];try{var a={project:"com.sankuai.fspfepayresource.finance.pay",devMode:e,page:{sample:1,auto:!1},resource:{sample:1,errSample:1},onErrorPush:function(e){return e.updateTags(n({},u()))}},r=getApp();i=new(r&&r.owl).OWL(a),c=i&&i.newMetric(),i&&i.resetPv()}catch(e){console.error(e)}}(e.runtime===f.test)},k={sdkVersion:"4.1.1",nbVersion:"6.2.0"},b="sdk_callup_cashier",g="sdk_preposed-cashier_wx_success",v={preposedCashier:"preposed-cashier",standardMiniprogramCashier:"standard-miniprogram-cashier",standardH5Cashier:"standard-h5-cashier",exceptionCashier:"exception-cashier"},_={default:"default",success:"success",fail:"fail",cancel:"cancel"},P={wx:"wxpay",mt:"mtpay"},I=f,T=void 0,S=I.production,w=!1,N={mtpay:{requestFinancePaySDKInfo:function(){return{sdkInfo:JSON.stringify(k)}},requestFinancePayment:function(s){if(!w){T=s.app||getApp(),w=!0,e(6e3),o.setMerchantQueryParams({callbackAppId:s.callback_app_id,callbackPath:s.callback_path,from:s.from,extParam:s.ext_param||"",h5Scheme:s.h5_scheme||o.merchantQueryParams.h5Scheme,callbackType:s.callback_type||o.merchantQueryParams.callbackType,rootPath:s.root_path||o.merchantQueryParams.rootPath}),h(n({},s,k)),m("sdk_start");var c=function(a){var r;S=a.runtime,function(a){T.financePay={};var r=function(e){var a=e;return delete a.cashierType,a};T.financePay.callbackSDKPay=function(t,s){var o={};try{delete(o=JSON.parse(JSON.stringify(s))).subscribeMessage}catch(e){console.log(e)}switch(function(e){T.financePay.tradeNo!==e.tradeNo&&p("[sdk]callup tradeno and actual tradeno not match,call "+e.callbackFun+" function",{tradeNoFromCashier:e.tradeNo,tradeNoFromApp:T.financePay.tradeNo})}(n({},s,{callbackFun:t})),t){case _.success:m("sdk_success_callback",o),e(500),a.success&&a.success(r(s));break;case _.fail:p("[sdk]pay fail "+(s.message||""),s,"error"),m("sdk_fail_callback",s),e(0),a.fail&&a.fail(r(s));break;case _.cancel:case _.default:default:m("sdk_cancel_callback",s),e(0),a.cancel&&a.cancel(r(s))}}}(a),r=a,["runtime","callback_app_id","from","productInfo"].forEach((function(e){r[e]||(S===I.test&&wx.showModal({content:"Incorrect Access parameters "+e+" filed",success:function(e){e.confirm},confirmText:"知道了",showCancel:!1}),p("[sdk]Incorrect Access parameters "+e+" filed",{params:r}))}));var t={};try{t=JSON.parse(a.productInfo),T.financePay.tradeNo=t.tradeNo}catch(r){if(a.tradeno&&a.pay_token)return T.financePay.tradeNo=a.tradeno,{productInfo:{tradeNo:a.tradeno,payToken:a.pay_token,sdkType:"miniprogram",productType:"standard-cashier"}};T.financePay.callbackSDKPay(_.fail,{message:"[sdk]JSON.parse productInfo fail(FE)",cashierType:v.exceptionCashier,resultSouceType:P.mt})}return{productInfo:t}}(s);if(i=c.productInfo,0!==Object.keys(i).length){var i,u=c.productInfo.productType||"",l=c.productInfo.sdkType||"";"preposed-cashier"===u?(m(b,{cashierType:v.preposedCashier}),function(e){var r=e.productInfo,t={},s={tradeNo:r.tradeNo,cashierType:v.preposedCashier,resultSouceType:P.wx};try{t=JSON.parse(r.url)}catch(e){return void T.financePay.callbackSDKPay(_.fail,n({},s,{message:"[sdk]JSON.parse productInfo.url fail(fe)",resultSouceType:P.mt}))}S!==I.test?(m("sdk_preposed-cashier_wx_start"),wx.requestPayment(n({},t,{success:function(){!function(e){var r=o.queryUrlParams.tmplIds||"";if(r)try{r=JSON.parse(r)}catch(e){p("tmplIds 入参异常",{queryUrlParams:o.queryUrlParams})}if(r&&0!==r.length){r&&r.length>3&&(r=r.slice(0,3));var t={};wx.requestSubscribeMessage({tmplIds:r,success:function(e){t.status="success",t.subscribeMessageSuccess=e},fail:function(e){t.status="fail",t.subscribeMessageFail=e},complete:function(r){t.subscribeMessageComplete=r,a(n({},e,{subscribeMessage:t}))}})}else a(e)}(s)},fail:function(e){"requestPayment:fail:cancel"===e.errMsg||"requestPayment:fail cancel"===e.errMsg||"requestPayment:fail user close qrcode"===e.errMsg?T.financePay.callbackSDKPay(_.cancel,n({},e,s)):T.financePay.callbackSDKPay(_.fail,n({},e,s))}}))):a(s)}(c)):"standard-cashier"===u&&"miniprogram"===l?(m(b,{cashierType:v.standardMiniprogramCashier}),function(e){var a=n({runtime:S},e,{tradeno:e.productInfo.tradeNo||"",pay_token:e.productInfo.payToken||"",standardParam:e.productInfo.standardParam||"",nbVersion:k.nbVersion,sdkVersion:k.sdkVersion,fromSDK:"1"});delete a.success,delete a.fail,delete a.cancel,delete a.productInfo,delete a.app,r((o.queryUrlParams.root_path||"")+"/finance-pay/pages/cashier/index?"+t(a))}(n({},s,c))):"standard-cashier"===u&&"h5"===l?(m(b,{cashierType:v.standardH5Cashier}),function(e){var a=T.globalData,n=a.openId,s=a.uuid,c=a.cityId,i=a.token,u=a.appid,l=a.location,p=void 0===l?{}:l,d=a.mt_localCity,m=void 0===d?{}:d,f=a.mtpayCityId,y={token:i,auth:"v2",tradeno:e.productInfo.tradeNo,pay_token:e.productInfo.payToken,pay_success_url:e.callback_path,nb_app:"weixin",nb_location:p?(p.orig_latitude||p.latitude||0)+"_"+(p.orig_longitude||p.longitude||0):"0_0",nb_ci:f||m&&m.id||c||"",openid:n,app_id:u,ext_param:e.ext_param||"",outer_business_data:e.ext_param||"",nb_uuid:s,degrade_ext_param:e.productInfo.standardParam,degradeFromMiniprogramSDK:1,callback_type:o.queryUrlParams.callback_type},h="https://npay.meituan.com";S===I.test?h="http://stable.pay.test.sankuai.com":S===I.staging&&(h="https://stable-pay.st.meituan.com");var k=h+"/i/cashier/show/index?"+t(y),b={tradeno:e.productInfo.tradeNo,from:e.from};r((o.queryUrlParams.root_path||"")+"/finance-pay/pages/h5/index?weburl="+encodeURIComponent(k)+"&"+t(b))}(n({},s,c))):T.financePay.callbackSDKPay(_.fail,{tradeNo:c.productInfo.tradeNo,cashierType:v.exceptionCashier,resultSouceType:P.mt,message:"[sdk]unable to open any cashier(FE)"})}}}}};module.exports=N}();
},{isPage:false,isComponent:false,currentFile:'finance-pay/pages/debug/@fdfe/mp-cashier/index.js'});$gwx50_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_0 || [];
function gz$gwx50_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_0=true;
var x=['./finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'] = [$gwx50_XC_0, './finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/bonus-pay-type/index.wxml'] = $gwx50_XC_0( './finance-pay/pages/cashier/components/bonus-pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/bonus-pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/bonus-pay-type/index.js";define("finance-pay/pages/cashier/components/bonus-pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=t(require("../../../../common/mitt")),s=t(require("../../../../common/util")),i=require("../../../../common/analytics"),o=t(require("../../../../common/constants")),u=o.default.DATA_SWITCH_EVENT,n=o.default.DISABLED_BONUS_EVENT,a=o.default.MT_BACKUP_PAY,c=o.default.ECNY_PAY;Component({properties:{selectedPayType:String,bonus:{type:Object,observer:function(){var t=this.properties.selectedPayType,e=s.default.isValidObject(this.properties.bonus),o=e&&this.properties.bonus.bonusReduce<=0||t===a||t===c,u=!o&&this.properties.bonus.bonusUseSwitch,n=this.properties.bonus.bonusReduce;this.setData({disabled:o,hasBonus:e,bonusReduce:Number.parseFloat(n).toFixed(2)}),o||this.setData({originBonusUseSwitch:u}),this.properties.bonus.bonusUseSwitch!==u&&this.setData({"bonus.bonusUseSwitch":u}),this.emitBonusSwitch(u),e&&(0,i.moduleView)("b_pay_mgniab9u_mv",{switchValue:u})}}},data:{hasBonus:!1,disabled:!1,originBonusUseSwitch:!1,bonusReduce:""},attached:function(){this.bonusDisabledListener()},methods:{switchBonus:function(t){var e=t.detail.value;this.setData({originBonusUseSwitch:e}),this.emitBonusSwitch(e),(0,i.moduleClick)("b_pay_mgniab9u_mc",{switchValue:e})},emitBonusSwitch:function(t){e.default.emit(u,{switchStatus:t})},bonusDisabledListener:function(){var t=this;e.default.on(n,(function(e){e&&t.data.hasBonus?(t.setData({disabled:!0,"bonus.bonusUseSwitch":!1}),t.emitBonusSwitch(!1)):t.data.hasBonus&&t.setData({disabled:!1,"bonus.bonusUseSwitch":t.data.originBonusUseSwitch})}))}},detached:function(){e.default.off(n)}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/bonus-pay-type/index.js'});require("finance-pay/pages/cashier/components/bonus-pay-type/index.js");$gwx50_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_1 || [];
function gz$gwx50_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order'])
Z([[6],[[7],[3,'orderData']],[3,'showTotalFee']])
Z([[7],[3,'showOrderInfoSuspend']])
Z([3,'info'])
Z([[7],[3,'orderInfo']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_1=true;
var x=['./finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_1_1()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,1,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,2,e,s,gg)){cI.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'slot',3,e,s,gg)
var lK=_mz(z,'pay-order-info',['orderInfo',4,'slot',1],[],e,s,gg)
_(oJ,lK)
_(cI,oJ)
}
oH.wxXCkey=1
cI.wxXCkey=1
cI.wxXCkey=3
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'] = [$gwx50_XC_1, './finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'] = $gwx50_XC_1( './finance-pay/pages/cashier/components/cashier-order-fee/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/cashier-order-fee/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/cashier-order-fee/index.js";define("finance-pay/pages/cashier/components/cashier-order-fee/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("../../../../common/mitt")),o=e(require("../../../../common/util")),r=e(require("../countdown-class/index")),s=require("../../../../business/common-callback"),a=require("../../../../common/monitor"),i=e(require("../../../../common/constants")),n=i.default.STORAGE_RESULT,u=i.default.ON_HIDE_EVENT,d=i.default.PAY_TYPE_FOR_BUSINESS,l=i.default.ON_ORDER_SUCCESS_EVENT,c=void 0;Component({properties:{orderData:{type:Object,observer:"getOrderData"}},data:{timeout:!1,clock:"00:00:00",orderTitleArrow:!1,orderInfo:{},showOrderInfoSuspend:!1,shouldShowModal:!0,finalFee:"",total_fee:""},pageLifetimes:{show:function(){this.setData({shouldShowModal:!0})},hide:function(){this.setData({shouldShowModal:!1})}},attached:function(){this.onHideListener(),this.onOrderSuccessListener()},detached:function(){t.default.off(u),t.default.off(l),c&&(c.clearTimer(),c=null)},methods:{getOrderData:function(){var e=this.properties.orderData.order_info;this.setData({finalFee:Number.parseFloat(this.properties.orderData.final_fee||0).toFixed(2),totalFee:Number.parseFloat(this.properties.orderData.total_fee).toFixed(2)}),o.default.isValidObject(e)&&this.setData({orderInfo:e,orderTitleArrow:!0});var t=this.properties.orderData,s=t.current_time,a=void 0===s?0:s,i=t.expire_time,n=void 0===i?0:i;n&&!c&&(c=new r.default(a,n,this.countDownTimeout.bind(this),this.onCountDown.bind(this)))},showOrderInfoModal:function(){this.data.orderTitleArrow&&this.setData({showOrderInfoSuspend:!0})},countDownTimeout:function(){var e=this;this.setData({timeout:!0}),this.data.shouldShowModal&&(wx.showModal({title:"支付超时",content:"订单已取消，请重新下单",showCancel:!1,confirmText:"知道了",confirmColor:"#222222",success:function(t){t.confirm&&(e.resetResultStorageSync(),(0,s.backMiniprogram)())}}),this.triggerEvent("updateresult",{payResultStatus:n.fail,resultSouceType:d.mt,errorMessage:{message:"支付超时, 订单已取消，请重新下单（前端）"}}),(0,a.reportDetailJsError)("收银台支付超时",{data:"支付超时"}))},onCountDown:function(e){this.setData({clock:e})},onOrderSuccessListener:function(){var e=this;t.default.on(l,(function(){e.setData({shouldShowModal:!1})}))},onHideListener:function(){var e=this;t.default.on(u,(function(){e.setData({showOrderInfoSuspend:!1})}))},resetResultStorageSync:function(){this.data.alreadySucceed?this.triggerEvent("updateresult",{payResultStatus:n.success,resultSouceType:d.wx}):this.triggerEvent("updateresult",{payResultStatus:n.fail,resultSouceType:d.mt,errorMessage:{message:"支付超时, 订单已取消，请重新下单（前端）"}})}}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/cashier-order-fee/index.js'});require("finance-pay/pages/cashier/components/cashier-order-fee/index.js");$gwx50_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_2 || [];
function gz$gwx50_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectPayTypeFun'])
Z([a,[3,'pay-info '],[[2,'?:'],[[7],[3,'isUnusableStatus']],[1,'pay-info-unusable'],[1,'']]])
Z([[7],[3,'creditPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_2=true;
var x=['./finance-pay/pages/cashier/components/credit-pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_2_1()
var tM=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var eN=_n('pay-type-cell')
_rz(z,eN,'payInfo',2,e,s,gg)
_(tM,eN)
_(r,tM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/credit-pay-type/index.wxml'] = [$gwx50_XC_2, './finance-pay/pages/cashier/components/credit-pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/credit-pay-type/index.wxml'] = $gwx50_XC_2( './finance-pay/pages/cashier/components/credit-pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/credit-pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/credit-pay-type/index.js";define("finance-pay/pages/cashier/components/credit-pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=t(require("../../../../common/mitt")),a=require("../../../../common/monitor"),s=t(require("../../../../common/constants")),n=s.default.CHANGE_PAY_TYPE,i=s.default.PAY_TYPE_STATUS;Component({properties:{payInfo:{type:Object,observer:"getCreditPayInfo"},selected:Boolean},data:{creditPayInfo:{},isUnusableStatus:!1},methods:{getCreditPayInfo:function(){var t=this.properties.payInfo,e=t.icon,s=t.name,n=t.exceed_desc,o=t.status_info,r=t.status,u=t.pay_type,c=o;r===i.exceedLimit&&(c=n);var p=!1,d=e.enable;r!==i.weak&&r!==i.exceedLimit||((0,a.reportDetailAjaxError)("后端下发不可用月付支付"),d=e.disable,p=!0),this.setUnstableStatus(p),this.setData({creditPayInfo:{name:s,iconUrl:d,payInfoDesc:c,payType:u}})},setUnstableStatus:function(t){this.setData({isUnusableStatus:t}),this.data.isUnusableStatus&&(0,a.reportDetailJsError)("收银台月付支付不可用",{payInfo:this.properties.payInfo})},selectPayTypeFun:function(){this.data.isUnusableStatus||e.default.emit(n,this.data.creditPayInfo.payType)}}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/credit-pay-type/index.js'});require("finance-pay/pages/cashier/components/credit-pay-type/index.js");$gwx50_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_3 || [];
function gz$gwx50_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectPayTypeFun'])
Z([a,[3,'pay-info '],[[2,'?:'],[[7],[3,'isUnusableStatus']],[1,'pay-info-unusable'],[1,'']]])
Z([[7],[3,'ecnyPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_3=true;
var x=['./finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_3_1()
var oP=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var xQ=_n('pay-type-cell')
_rz(z,xQ,'payInfo',2,e,s,gg)
_(oP,xQ)
_(r,oP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'] = [$gwx50_XC_3, './finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/ecny-pay-type/index.wxml'] = $gwx50_XC_3( './finance-pay/pages/cashier/components/ecny-pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/ecny-pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/ecny-pay-type/index.js";define("finance-pay/pages/cashier/components/ecny-pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("../../../../common/mitt")),a=require("../../../../common/monitor"),n=e(require("../../../../common/constants")),s="show_ecny_pay",o=n.default.CHANGE_PAY_TYPE,i=n.default.PAY_TYPE_STATUS;Component({properties:{payInfo:{type:Object,observer:"getECNYPayInfo"},selected:{type:Boolean}},data:{ecnyPayInfo:{},isUnusableStatus:!1},ready:function(){(0,a.reportMetric)(s)},methods:{getECNYPayInfo:function(){var e=this.properties.payInfo,t=e.icon,a=e.name,n=e.exceed_desc,s=e.status_info,o=e.status,r=e.pay_type,u=s;o===i.exceedLimit&&(u=n);var c=!1,y=t.enable;o!==i.weak&&o!==i.exceedLimit||(y=t.disable,c=!0),this.setUnstableStatus(c),this.setData({ecnyPayInfo:{name:a,iconUrl:y,payInfoDesc:u,payType:r}})},setUnstableStatus:function(e){this.setData({isUnusableStatus:e}),this.data.isUnusableStatus&&(0,a.reportDetailJsError)("收银台数币支付不可用",{payInfo:this.properties.payInfo})},selectPayTypeFun:function(){this.data.isUnusableStatus||t.default.emit(o,this.data.ecnyPayInfo.payType)}}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/ecny-pay-type/index.js'});require("finance-pay/pages/cashier/components/ecny-pay-type/index.js");$gwx50_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_4 || [];
function gz$gwx50_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bankIndex'])
Z([3,'bank'])
Z([[7],[3,'banklist']])
Z(z[0])
Z([3,'selectBank'])
Z([[2,'?:'],[[12],[[6],[[7],[3,'tools']],[3,'cardSelected']],[[5],[[5],[[7],[3,'selectedBankIndex']]],[[7],[3,'bankIndex']]]],[1,'wallet-item checked'],[1,'wallet-item']])
Z([[7],[3,'bankIndex']])
Z([[2,'&&'],[[6],[[7],[3,'bank']],[3,'bottomlabels']],[[6],[[6],[[7],[3,'bank']],[3,'bottomlabels']],[3,'length']]])
Z([3,'labelIndex'])
Z([3,'label'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getBottomLabels']],[[5],[[6],[[7],[3,'bank']],[3,'bottomlabels']]]])
Z(z[8])
Z([[2,'==='],[[6],[[7],[3,'label']],[3,'style']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_4=true;
var x=['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_4_1()
var fS=_v()
_(r,fS)
var cT=function(oV,hU,cW,gg){
var lY=_mz(z,'view',['bindtap',4,'class',1,'data-index',2],[],oV,hU,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,7,oV,hU,gg)){aZ.wxVkey=1
var t1=_v()
_(aZ,t1)
var e2=function(o4,b3,x5,gg){
var f7=_v()
_(x5,f7)
if(_oz(z,12,o4,b3,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
return x5
}
t1.wxXCkey=2
_2z(z,10,e2,oV,hU,gg,t1,'label','labelIndex','labelIndex')
}
aZ.wxXCkey=1
_(cW,lY)
return cW
}
fS.wxXCkey=2
_2z(z,2,cT,e,s,gg,fS,'bank','bankIndex','bankIndex')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/ecny-wallet/index.wxml'] = [$gwx50_XC_4, './finance-pay/pages/cashier/components/ecny-wallet/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/ecny-wallet/index.wxml'] = $gwx50_XC_4( './finance-pay/pages/cashier/components/ecny-wallet/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/ecny-wallet/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/ecny-wallet/index.js";define("finance-pay/pages/cashier/components/ecny-wallet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../common/util"),n=(e=t)&&e.__esModule?e:{default:e};Component({properties:{originalFee:{type:Number,value:0},ecnyWalletInfo:{type:Object,value:{}},showECNYWallet:{type:Boolean,value:!1}},data:{selectedBankIndex:-1,totalFee:0,banklist:[],selectedBank:{},transformWallet:!1},ready:function(){this.setSelectedBankIndex(),this.setFee(),this.setData({transformWallet:this.properties.showECNYWallet})},methods:{submitECNYPay:function(){this.triggerEvent("submitECNYPay")},showPassVerify:function(){this.triggerEvent("showPassVerify")},closeECNYWallet:function(){this.triggerEvent("closeECNYWallet")},getBankIcon:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e&&1==+e.status?n.default.getProp(e,["icon","disable"],""):n.default.getProp(e,["icon","enable"],"")},selectBank:function(e){var t=e.currentTarget.dataset.index,a=n.default.getProp(this.properties,["ecnyWalletInfo","banklist"],[]);this.setData({selectedBankIndex:t,selectedBank:a[t]}),this.setFee(),this.closeECNYWallet(),this.triggerEvent("setSelectedBank",{selectedBank:this.data.selectedBank})},setSelectedBankIndex:function(){var e=n.default.getProp(this.properties,["ecnyWalletInfo","banklist"],[]),t=e.findIndex((function(e){return e.selected}));this.setData({selectedBankIndex:t,selectedBank:e[t]})},setFee:function(){var e,t=n.default.getProp(this.properties,["ecnyWalletInfo","banklist"],[]),a=n.default.getProp(this.data,["selectedBank","discounts","no_balance","reduce"],0),s=this.properties.originalFee||0;e=s-a>0?(s-a).toFixed(2):0,this.setData({banklist:t,totalFee:e}),this.triggerEvent("setECNYOrderInfo",{ecnyOrderInfo:{totalFee:e}})}}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/ecny-wallet/index.js'});require("finance-pay/pages/cashier/components/ecny-wallet/index.js");$gwx50_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_5 || [];
function gz$gwx50_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectPayTypeFun'])
Z([3,'pay-info'])
Z([[7],[3,'mtPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_5=true;
var x=['./finance-pay/pages/cashier/components/mt-pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_5_1()
var h9=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var o0=_n('pay-type-cell')
_rz(z,o0,'payInfo',2,e,s,gg)
_(h9,o0)
_(r,h9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/mt-pay-type/index.wxml'] = [$gwx50_XC_5, './finance-pay/pages/cashier/components/mt-pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/mt-pay-type/index.wxml'] = $gwx50_XC_5( './finance-pay/pages/cashier/components/mt-pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/mt-pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/mt-pay-type/index.js";define("finance-pay/pages/cashier/components/mt-pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("../../../../common/mitt")),o=require("../../../../common/monitor"),n=e(require("../../../../common/constants")).default.CHANGE_PAY_TYPE,a="show_mt_pay";Component({properties:{payInfo:{type:Object,observer:"getMtPayInfo"},selected:Boolean},data:{mtPayInfo:{}},ready:function(){(0,o.reportMetric)(a),(0,o.reportDetailJsError)("展示美团支付")},methods:{getMtPayInfo:function(){var e=this.properties.payInfo,t=e.icon,o=e.name,n=e.status_info,a=e.pay_type;this.setData({mtPayInfo:{name:o,iconUrl:t.enable,payInfoDesc:n,payType:a}})},selectPayTypeFun:function(){t.default.emit(n,this.data.mtPayInfo.payType)}}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/mt-pay-type/index.js'});require("finance-pay/pages/cashier/components/mt-pay-type/index.js");$gwx50_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_6 || [];
function gz$gwx50_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'transInfo']],[3,'bonusUseSwitch']],[[7],[3,'transInfo']]],[[6],[[7],[3,'transInfo']],[3,'labels']]],[[6],[[6],[[7],[3,'transInfo']],[3,'labels']],[3,'length']]])
Z([3,'labelIndex'])
Z([3,'label'])
Z([[2,'||'],[[12],[[6],[[6],[[7],[3,'transInfo']],[3,'labels']],[3,'slice']],[[5],[[5],[1,0]],[1,3]]],[[4],[[5]]]])
Z(z[1])
Z([[2,'&&'],[[6],[[7],[3,'label']],[3,'content']],[[2,'==='],[[6],[[7],[3,'label']],[3,'style']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_6=true;
var x=['./finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_6_1()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
var lCB=_v()
_(oBB,lCB)
var aDB=function(eFB,tEB,bGB,gg){
var xIB=_v()
_(bGB,xIB)
if(_oz(z,5,eFB,tEB,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
return bGB
}
lCB.wxXCkey=2
_2z(z,3,aDB,e,s,gg,lCB,'label','labelIndex','labelIndex')
}
oBB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'] = [$gwx50_XC_6, './finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pass-mt-pay/index.wxml'] = $gwx50_XC_6( './finance-pay/pages/cashier/components/pass-mt-pay/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pass-mt-pay/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pass-mt-pay/index.js";define("finance-pay/pages/cashier/components/pass-mt-pay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{transInfo:Object}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pass-mt-pay/index.js'});require("finance-pay/pages/cashier/components/pass-mt-pay/index.js");$gwx50_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_7 || [];
function gz$gwx50_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'modal-front '],[[2,'?:'],[[7],[3,'transformModal']],[1,'transform-modal'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[1,8]],[1,'no-password-modal'],[1,'']]])
Z([[12],[[6],[[7],[3,'tools']],[3,'compareFee']],[[5],[[5],[[7],[3,'showOriginalFee']]],[[7],[3,'showFinalFee']]]])
Z([[2,'==='],[[7],[3,'payType']],[[6],[[7],[3,'constants']],[3,'ECNY_PAY']]])
Z([3,'showECNYWallet'])
Z([3,'wallet-item'])
Z([[2,'>'],[[7],[3,'bankLength']],[1,1]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'selectedBank']],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']]],[[6],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']],[3,'length']]])
Z([3,'labelIndex'])
Z([3,'label'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getBottomLabels']],[[5],[[6],[[7],[3,'selectedBank']],[3,'bottomlabels']]]])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'label']],[3,'style']],[1,2]])
Z([[2,'==='],[[7],[3,'payType']],[[6],[[7],[3,'constants']],[3,'CREDIT_PAY']]])
Z([[7],[3,'transInfo']])
Z([[2,'==='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[[6],[[6],[[7],[3,'constants']],[3,'VERIFY_TYPE']],[3,'dynamicNoPassword']]])
Z([[2,'!=='],[[6],[[7],[3,'cashdeskInfo']],[3,'verify_type']],[[6],[[6],[[7],[3,'constants']],[3,'VERIFY_TYPE']],[3,'dynamicNoPassword']]])
Z([3,'showKeyboard'])
Z([3,'password-wrap'])
Z([[7],[3,'inputLength']])
Z([3,'index'])
Z([[2,'>='],[[6],[[7],[3,'password']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_7=true;
var x=['./finance-pay/pages/cashier/components/pass-verify/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_7_1()
var fKB=_n('view')
_rz(z,fKB,'class',0,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,1,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,2,e,s,gg)){hMB.wxVkey=1
var aRB=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,5,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,6,e,s,gg)){eTB.wxVkey=1
var bUB=_v()
_(eTB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_v()
_(fYB,h1B)
if(_oz(z,11,oXB,xWB,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
return fYB
}
bUB.wxXCkey=2
_2z(z,9,oVB,e,s,gg,bUB,'label','labelIndex','labelIndex')
}
tSB.wxXCkey=1
eTB.wxXCkey=1
_(hMB,aRB)
}
var oNB=_v()
_(fKB,oNB)
if(_oz(z,12,e,s,gg)){oNB.wxVkey=1
var o2B=_n('pass-mt-pay')
_rz(z,o2B,'transInfo',13,e,s,gg)
_(oNB,o2B)
}
var cOB=_v()
_(fKB,cOB)
if(_oz(z,14,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(fKB,oPB)
if(_oz(z,15,e,s,gg)){oPB.wxVkey=1
var c3B=_mz(z,'view',['catchtap',16,'class',1],[],e,s,gg)
var o4B=_v()
_(c3B,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_v()
_(e8B,o0B)
if(_oz(z,20,t7B,a6B,gg)){o0B.wxVkey=1
}
o0B.wxXCkey=1
return e8B
}
o4B.wxXCkey=2
_2z(z,18,l5B,e,s,gg,o4B,'item','index','index')
_(oPB,c3B)
}
var lQB=_v()
_(fKB,lQB)
if(_oz(z,21,e,s,gg)){lQB.wxVkey=1
}
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
oNB.wxXCkey=3
cOB.wxXCkey=1
oPB.wxXCkey=1
lQB.wxXCkey=1
_(r,fKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pass-verify/index.wxml'] = [$gwx50_XC_7, './finance-pay/pages/cashier/components/pass-verify/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pass-verify/index.wxml'] = $gwx50_XC_7( './finance-pay/pages/cashier/components/pass-verify/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pass-verify/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pass-verify/index.js";define("finance-pay/pages/cashier/components/pass-verify/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},a=e(require("../../../../common/sm2/index")),r=e(require("../../../../common/env")),s=e(require("../../../../common/util")),i=e(require("../../../../common/constants")),o=require("../../../../common/monitor"),n=require("../../../../business/common-callback"),c=e(require("../mt-pay-class/index")),u=e(require("../ecny-pay-class/index")),f=i.default.VERIFY_PARAMS,l=i.default.FIND_PASSWORD_PARAMS,d=i.default.ENV_RUNTIME,p=i.default.ECNY_PAY,h=i.default.CREDIT_PAY,y=[];Component({properties:{bankLength:{type:Number,value:0},payType:{type:String,value:""},originalFee:{type:Number,value:{}},finalFee:{type:Number,value:{}},cashdeskInfo:{type:Object,value:{}},transInfo:{type:Object,value:{}},ecnyOrderInfo:{type:Object,value:{}},selectedBank:{type:Object,value:{}},inputLength:{type:Number,value:6},keynumber:{type:String,value:"1234567890"},showPassVerify:{type:Boolean,value:!1}},data:{constants:i.default,showErrorTip:!1,errorMessage:"",inputFocus:!0,password:"",numberval:[],transformModal:!1,transformKeyboard:!1,showFinalFee:0},attached:function(){var e=0;this.properties.payType===p?e=this.properties.ecnyOrderInfo.totalFee:this.properties.payType===h&&(e=this.properties.finalFee),this.setData({showFinalFee:Number.parseFloat(e||0).toFixed(2),showOriginalFee:Number.parseFloat(this.properties.originalFee||0).toFixed(2)})},ready:function(){this.setData({transformKeyboard:this.properties.showPassVerify,transformModal:this.properties.showPassVerify})},methods:{closePassVerify:function(){var e=this;this.setData({transformKeyboard:!1}),setTimeout((function(){e.triggerEvent("closePassVerify"),y=[]}),120)},getBankIcon:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e&&1==+e.status?s.default.getProp(e,["icon","disable"],""):s.default.getProp(e,["icon","enable"],"")},findPassword:function(){var e=t({close_miniprogram_webview:1,riskScene:l.riskScene,scene:l.scene},r.default.commonParams,r.default.staticData);delete e.nb_fingerprint;var a=s.default.getOrigin()+"/resource/iwallet/verify.html?"+s.default.stringify(e),i=(r.default.merchantQueryParams.rootPath||"")+"/finance-pay/pages/h5/index?f_token=1&weburl="+encodeURIComponent(a);wx.navigateTo({url:i})},showECNYWallet:function(){this.triggerEvent("showECNYWallet")},formSubmit:function(){var e=this,t=this.properties.payType,a=this.properties.cashdeskInfo;if(t===h){var s=a.submit_url,i={verify_type:a.verify_type};this.data.password&&(i.pay_password=this.data.password),c.default.startPay(s,i,(function(){e.closePassVerify()}),(function(t){e.verifyFailed(t)}))}else if(t===p){var n={pay_password:this.data.password};u.default.startPay(n,(function(t){t.payToken&&(r.default.setVerifyToken(t.payToken),e.verifySuccess())}),(function(t){e.verifyFailed(t,!0)}))}else(0,o.reportDetailJsError)("[异常流程节点]未知支付方式弹密码验证弹窗")},encrypt:function(e){var s,i=[];for(var o in s=r.default.envRuntime===d.test?"04a78b0cd259f77265c2cddda7a5f2088e90056df661e1620db12b575372e91e60b8d3326a4e6e8bf3dde9309624aa335257374f7e03f680f98e7f99296c2dc711":"044232533174f048e3ae6e6dc86ae8aa93720a5c12151863c1200499fa1a4bdbf78ff3c97b77168d66b61ae81a937df416554ec3e82cbc305c83a961ca970bfc2c",e)e.hasOwnProperty(o)&&""!==e[o]&&(e[o]="04"+a.default.doEncrypt(e[o],s,1),i.push(o));return t({},e,{encrypt_params:JSON.stringify(i),encrypt_type:3})},verifySuccess:function(){this.closePassVerify(),this.triggerEvent("verifySuccess")},verifyFailed:function(e,t){this.clearPassword(),+e.level===n.CommonErrorLevel.INLINE?this.showError(e.message):118013==+e.code||965001==+e.code?this.showError("密码错误次数过多，请找回密码后重试"):120051==+e.code?this.setPassword():t?(this.hideError(),wx.showToast({title:e.message||"服务器忙，请稍后再试",icon:"none",duration:2e3})):this.closePassVerify()},setPassword:function(){wx.showModal({title:"提示",content:"为了您的账户安全，请设置美团支付密码（非微信支付密码）",confirmText:"去设置",showCancel:!0,success:function(e){if(e.confirm){var a=t({scene:l.scene,verifyNo:f.verifyNo,partnerId:f.partnerid,close_miniprogram_webview:1,closeWebview:1,nb_nav_back:1,merchantNo:"",tradeno:r.default.tradeno},r.default.commonParams,r.default.staticData);delete a.nb_fingerprint;var i=s.default.getOrigin()+"/resource/pass-verify/setting.html?"+s.default.stringify(a),o=(r.default.merchantQueryParams.rootPath||"")+"/finance-pay/pages/h5/index?f_token=1&weburl="+encodeURIComponent(i);wx.navigateTo({url:o})}}})},showError:function(e){this.setData({errorMessage:e||"",showErrorTip:!0})},hideError:function(){this.setData({errorMessage:"",showErrorTip:!1})},keyboadrTap:function(e){var t=e.target.dataset.value;switch(t){case"delete":y.pop(),this.setData({numberval:y,password:y.join("")}),this.triggerEvent("delete");break;case"cancle":this.triggerEvent("cancle"),y=[],this.setData({password:""});break;case"submit":if(""==this.data.password)return wx.showToast({title:"数据为空"}),!0;this.triggerEvent("submit",this.data.password),y=[],this.setData({password:""});break;default:y.push(t);var a=y.join("").replace(/^\./g,"").replace(".","#").replace(/\./g,"").replace("#",".").replace("X","*").replace(/\X/g,"").replace("*","x");this.setData({numberval:y,password:a}),a.length>=this.data.inputLength&&(this.setData({password:this.data.password.substr(0,this.data.inputLength)}),this.inputComplete())}},showKeyboard:function(){this.setData({inputFocus:!0})},hideKeyboard:function(){this.setData({inputFocus:!1})},inputComplete:function(){var e=this;setTimeout((function(){wx.showLoading({title:"加载中",mask:!0}),e.clearErrorMessage(),e.formSubmit()}),200)},clearPassword:function(){y=[],this.setData({password:""})},clearErrorMessage:function(){this.setData({errorMessage:""})}}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pass-verify/index.js'});require("finance-pay/pages/cashier/components/pass-verify/index.js");$gwx50_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_8 || [];
function gz$gwx50_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'block'])
Z([[6],[[7],[3,'orderInfo']],[3,'block']])
Z([a,[3,'block-'],[[7],[3,'index']]])
Z([[6],[[7],[3,'block']],[3,'content']])
Z([a,[3,'content-'],z[2][2]])
Z([[6],[[7],[3,'item']],[3,'item_value']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_8=true;
var x=['./finance-pay/pages/cashier/components/pay-order-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_8_1()
var oBC=_v()
_(r,oBC)
var fCC=function(hEC,cDC,oFC,gg){
var oHC=_v()
_(oFC,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_v()
_(eLC,oNC)
if(_oz(z,5,tKC,aJC,gg)){oNC.wxVkey=1
}
oNC.wxXCkey=1
return eLC
}
oHC.wxXCkey=2
_2z(z,3,lIC,hEC,cDC,gg,oHC,'item','index','content-{{index}}')
return oFC
}
oBC.wxXCkey=2
_2z(z,1,fCC,e,s,gg,oBC,'block','index','block-{{index}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pay-order-info/index.wxml'] = [$gwx50_XC_8, './finance-pay/pages/cashier/components/pay-order-info/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pay-order-info/index.wxml'] = $gwx50_XC_8( './finance-pay/pages/cashier/components/pay-order-info/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pay-order-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pay-order-info/index.js";define("finance-pay/pages/cashier/components/pay-order-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{orderInfo:{type:Object}}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pay-order-info/index.js'});require("finance-pay/pages/cashier/components/pay-order-info/index.js");$gwx50_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_9 || [];
function gz$gwx50_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_9=true;
var x=['./finance-pay/pages/cashier/components/pay-type-cell/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pay-type-cell/index.wxml'] = [$gwx50_XC_9, './finance-pay/pages/cashier/components/pay-type-cell/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pay-type-cell/index.wxml'] = $gwx50_XC_9( './finance-pay/pages/cashier/components/pay-type-cell/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pay-type-cell/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pay-type-cell/index.js";define("finance-pay/pages/cashier/components/pay-type-cell/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{payInfo:{type:Object}}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pay-type-cell/index.js'});require("finance-pay/pages/cashier/components/pay-type-cell/index.js");$gwx50_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_10 || [];
function gz$gwx50_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPayInfo']])
Z([3,'selectPayTypeFun'])
Z([[2,'?:'],[[7],[3,'isUnusableStatus']],[1,'pay-info pay-info-unusable'],[1,'pay-info']])
Z([[7],[3,'wxPayInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_10=true;
var x=['./finance-pay/pages/cashier/components/pay-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_10_1()
var fQC=_v()
_(r,fQC)
if(_oz(z,0,e,s,gg)){fQC.wxVkey=1
var cRC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var hSC=_n('pay-type-cell')
_rz(z,hSC,'payInfo',3,e,s,gg)
_(cRC,hSC)
_(fQC,cRC)
}
fQC.wxXCkey=1
fQC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pay-type/index.wxml'] = [$gwx50_XC_10, './finance-pay/pages/cashier/components/pay-type/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pay-type/index.wxml'] = $gwx50_XC_10( './finance-pay/pages/cashier/components/pay-type/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pay-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pay-type/index.js";define("finance-pay/pages/cashier/components/pay-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("../../../../common/mitt")),a=require("../../../../common/monitor"),s=e(require("../../../../common/util")),o=e(require("../../../../common/constants")),n=o.default.SHOW_MTPAY_EVENT,i=o.default.WX_JSPAY,r=o.default.CHANGE_PAY_TYPE,u=1,f=4;Component({properties:{payInfo:{type:Object,observer:"getPayInfo"},selected:{type:Boolean}},data:{wxPayInfo:{},showPayInfo:!1,isUnusableStatus:!1},methods:{getPayInfo:function(){if(s.default.isValidObject(this.properties.payInfo)){var e=this.properties.payInfo,t=e.icon,a=void 0===t?{}:t,o=e.name,n=e.exceed_desc,i=e.status_info,r=e.status,l=i;r===f&&(l=n);var c=a.enable,p=!1;r!==u&&r!==f||(c=a.disable,p=!0),this.setData({wxPayInfo:{iconUrl:c,name:o,payInfoDesc:l},showPayInfo:!0}),this.setUnstableStatus(p)}},setUnstableStatus:function(e){this.setData({isUnusableStatus:e}),t.default.emit(n,{show:e,selected:e,wxUsable:!e}),e&&(0,a.reportDetailJsError)("收银台首页支付方式不可用，请立刻处理",{payInfo:this.properties.payInfo})},selectPayTypeFun:function(){this.data.isUnusableStatus||t.default.emit(r,i)}}})}();
},{isPage:false,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pay-type/index.js'});require("finance-pay/pages/cashier/components/pay-type/index.js");$gwx50_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_11 || [];
function gz$gwx50_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPage']])
Z([3,'mt-pay-container'])
Z([[7],[3,'alreadySucceed']])
Z([3,'triggerSetPayResultInfo'])
Z([[7],[3,'orderData']])
Z([[7],[3,'wxPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'WX_JSPAY']]])
Z([[7],[3,'showECNYPay']])
Z([[7],[3,'ecnyPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'ECNY_PAY']]])
Z([[7],[3,'showCreditPay']])
Z([[7],[3,'creditPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'CREDIT_PAY']]])
Z([[7],[3,'showMTPay']])
Z([[7],[3,'mtPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'MT_BACKUP_PAY']]])
Z([[7],[3,'bonus']])
Z([[7],[3,'selectedPayType']])
Z([[2,'||'],[[7],[3,'showECNYWallet']],[[7],[3,'showPassVerify']]])
Z([3,'modal'])
Z([[7],[3,'showECNYWallet']])
Z([3,'triggerCloseECNYWallet'])
Z([3,'triggerSetECNYOrderInfo'])
Z([3,'triggerSetSelectedBank'])
Z([3,'triggerShowPassVerify'])
Z([[7],[3,'ecnyWalletInfo']])
Z([[7],[3,'originTotalFee']])
Z(z[20])
Z([[7],[3,'showPassVerify']])
Z([[7],[3,'bankLength']])
Z([3,'triggerClosePassVerify'])
Z([3,'triggerShowECNYWallet'])
Z([3,'triggerVerifySuccess'])
Z([[7],[3,'cashdeskInfo']])
Z([[7],[3,'ecnyOrderInfo']])
Z([[6],[[7],[3,'orderData']],[3,'final_fee']])
Z(z[26])
Z(z[17])
Z([[7],[3,'selectedBank']])
Z(z[28])
Z([[7],[3,'transInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_11=true;
var x=['./finance-pay/pages/cashier/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_11_1()
var cUC=e_[x[0]].j
var oVC=_v()
_(r,oVC)
if(_oz(z,0,e,s,gg)){oVC.wxVkey=1
var lWC=_n('view')
_rz(z,lWC,'class',1,e,s,gg)
var o2C=_mz(z,'cashier-order-fee',['alreadySucceed',2,'bind:updateresult',1,'orderData',2],[],e,s,gg)
_(lWC,o2C)
var x3C=_mz(z,'pay-type',['payInfo',5,'selected',1],[],e,s,gg)
_(lWC,x3C)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,7,e,s,gg)){aXC.wxVkey=1
var o4C=_mz(z,'ecny-pay-type',['payInfo',8,'selected',1],[],e,s,gg)
_(aXC,o4C)
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,10,e,s,gg)){tYC.wxVkey=1
var f5C=_mz(z,'credit-pay-type',['payInfo',11,'selected',1],[],e,s,gg)
_(tYC,f5C)
}
var eZC=_v()
_(lWC,eZC)
if(_oz(z,13,e,s,gg)){eZC.wxVkey=1
var c6C=_mz(z,'mt-pay-type',['payInfo',14,'selected',1],[],e,s,gg)
_(eZC,c6C)
}
var h7C=_mz(z,'bonus-pay-type',['bonus',16,'selectedPayType',1],[],e,s,gg)
_(lWC,h7C)
var b1C=_v()
_(lWC,b1C)
if(_oz(z,18,e,s,gg)){b1C.wxVkey=1
var o8C=_n('view')
_rz(z,o8C,'class',19,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,20,e,s,gg)){c9C.wxVkey=1
var lAD=_mz(z,'ecny-wallet',['bind:closeECNYWallet',21,'bind:setECNYOrderInfo',1,'bind:setSelectedBank',2,'bind:showPassVerify',3,'ecnyWalletInfo',4,'originalFee',5,'showECNYWallet',6],[],e,s,gg)
_(c9C,lAD)
}
var o0C=_v()
_(o8C,o0C)
if(_oz(z,28,e,s,gg)){o0C.wxVkey=1
var aBD=_mz(z,'pass-verify',['bankLength',29,'bind:closePassVerify',1,'bind:showECNYWallet',2,'bind:verifySuccess',3,'cashdeskInfo',4,'ecnyOrderInfo',5,'finalFee',6,'originalFee',7,'payType',8,'selectedBank',9,'showPassVerify',10,'transInfo',11],[],e,s,gg)
_(o0C,aBD)
}
c9C.wxXCkey=1
c9C.wxXCkey=3
o0C.wxXCkey=1
o0C.wxXCkey=3
_(b1C,o8C)
}
aXC.wxXCkey=1
aXC.wxXCkey=3
tYC.wxXCkey=1
tYC.wxXCkey=3
eZC.wxXCkey=1
eZC.wxXCkey=3
b1C.wxXCkey=1
b1C.wxXCkey=3
_(oVC,lWC)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oVC.wxXCkey=1
oVC.wxXCkey=3
cUC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/index.wxml'] = [$gwx50_XC_11, './finance-pay/pages/cashier/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/index.wxml'] = $gwx50_XC_11( './finance-pay/pages/cashier/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/index.js";define("finance-pay/pages/cashier/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},a=e(require("../../common/mitt")),r=require("../../common/initialize"),o=e(require("../../common/ajax")),s=e(require("../../common/env")),n=e(require("../../common/util")),i=e(require("./components/mt-pay-class/index")),c=require("../../common/analytics"),u=require("../../business/common-callback"),l=require("../../common/monitor"),d=e(require("../../common/constants")),f=require("../../business/subscribe"),p=getApp(),y="staging"===s.default.envRuntime,h="cashier-start",m="cashier-fetch-success",P="cashier-fetch-success-session",_="cashier-submit-btn",g="cashier-directpay-success",b="cashier-pay-success",T="cashier-pay-fail",S="cashier-before-start",w="pay_order_transfer_result",v="pay_result",C="cashier_onready",D="show_ECNY",k="show_credit_pay",I=d.default.SHOW_MTPAY_EVENT,M=d.default.WX_JSPAY,E=d.default.ECNY_PAY,x=d.default.MT_BACKUP_PAY,R=d.default.DATA_SWITCH_EVENT,N=d.default.DISABLED_BONUS_EVENT,O=d.default.CHANGE_PAY_TYPE,A=d.default.FINANCE_PAY_RESULT,Y=d.default.STORAGE_RESULT,U=d.default.COMMON_TTI_POINT,q=d.default.TTI_POINTS,V=d.default.PAY_TYPE_FOR_BUSINESS,L=d.default.CASHIER_TYPE_FOR_BUSINESS,B=d.default.PAY_TYPE_STATUS,F=d.default.CREDIT_PAY,W=d.default.SHOW_MTPAY_PASSWORD_VERIFY_EVENT,Q=d.default.ON_ORDER_SUCCESS_EVENT;Page({data:{constants:d.default,ttiStartTime:0,originTotalFee:0,orderData:{},bonus:{},bonusUseSwitch:!1,selectedPayType:M,showPage:!1,manualChangePayType:!1,eventSwitchResponse:!1,wxPayInfo:{},wxUsable:!0,degradeMode:!1,showMTPay:!1,cashdeskInfo:{},transInfo:{},mtPayInfo:{name:"美团支付",status:0,pay_type:x,status_info:"",icon:{disable:"https://p0.meituan.net/pay/f541441e59a1a2bf7974214486ce74671164.png",enable:"https://p1.meituan.net/pay/18c284e4fda1d48765e5d4a22f694dab1766.png"}},alreadySucceed:!1,showECNYPay:!1,showECNYWallet:!1,showCreditPay:!1,creditPayInfo:{},ecnyPayInfo:{},ecnyWalletInfo:{},bankLength:0,showPassVerify:!1,selectedBank:{},ecnyOrderInfo:{}},pageCustomData:{payResultStatus:"",resultSouceType:"",errorMessage:{},speedStartTime:0,hasReported:!1,throttlePayBtn:!1,standardParam:"",callICashier:!1},onLoad:function(e){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function r(o,s){try{var n=t[o](s),i=n.value}catch(e){return void a(e)}if(!n.done)return Promise.resolve(i).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(i)}("next")}))}}(regeneratorRuntime.mark((function a(){var o,n,i,u,d,f,y,m,P,_;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if((0,r.init)(e),(0,l.reportMetric)("miniprogram_cashier_onload_start"),(0,c.systemCheck)("b_pay_77f1ad4y_sc"),t.setData({ttiStartTime:Date.now()},(function(){(0,l.reportMetric)("miniprogram_cashier_onload_end")})),(0,l.reportMetric)(S),(0,l.reportPageLoad)(),t.pageCustomData.speedStartTime=t.data.ttiStartTime||Date.now(),t.removeResultStorageSync(),wx.showLoading({title:"加载中"}),t.getFingerPrint().then((function(e){s.default.setCommonParams({nb_fingerprint:e})})).catch((function(){})),o=e.mtUserId,n=e.token,i=p.$user.openId,u=p.$uuid,d=p.appId,f=p.$systemInfo||{},y=p.models.location.get()||{},0!==Object.keys(y).length){a.next=19;break}return a.next=18,p.models.location.fetch();case 18:y=a.sent;case 19:m=y.locationCity&&y.locationCity.id||1,P=m,_=p.$location||{},(0,l.reportMetric)(h),(0,l.reportMetric)(w,{result:"start"}),s.default.setCommonParams({token:n,userid:o||"",openid:i,app_id:d,nb_uuid:u,nb_ci:m||y&&mt_localCitylocationCity&&mt_localCitylocationCity.id||P||"",nb_location:_?(_.orig_latitude||_.latitude||0)+"_"+(_.orig_longitude||_.longitude||0):"0_0",nb_appversion:f&&f.version,wxSDKVersion:f&&f.SDKVersion,outer_business_data:s.default.queryUrlParams.ext_param||""}),t.initQueryParams(e),t.checkParams(e),s.default.setSubscribeMessage(),s.default.setPayResultInfo(),s.default.setPromotion(),t.fetchPageData();case 31:case"end":return a.stop()}}),a,t)})))()},onShow:function(){(0,c.pageView)("c_PJmoK")},onReady:function(){(0,l.reportMetric)(C),(0,c.systemCheck)("b_pay_9vinmi13_sc")},onHide:function(){(0,l.reportSpeed)()},onUnload:function(){a.default.off(R),a.default.off(I),a.default.off(O),a.default.off(W),(0,l.reportSpeed)();var e=s.default.payResultInfo,r=e.payResultStatus,o=e.resultSouceType,n=void 0===o?"":o,i=e.errorMessage;r||(r=Y.default),(0,u.setResultStorageSync)(r);var c=Object.keys(s.default.promotion||{}).length>0;if(!this.pageCustomData.callICashier&&!c){var d=s.default.subscribeMessage,f=t({},i,{resultSouceType:n,cashierType:L.standardMiniprogramCashier});Object.keys(d).length>0&&(f.subscribeMessage=d),(0,u.callbackSDKPay)(r,f)}},initQueryParams:function(e){var t={};Object.keys(e).forEach((function(a){t[a]=decodeURIComponent(e[a])})),e.callback_app_id===s.default.commonParams.app_id&&s.default.setIsSameMiniprogram(!0),s.default.setSwimlane(t.swimlane),s.default.setTradeNo(t.tradeno),s.default.setPayToken(t.pay_token),s.default.setMerchantQueryParams({callbackAppId:t.callback_app_id,callbackPath:t.callback_path,from:t.from,extParam:t.ext_param||"",h5Scheme:t.h5_scheme||s.default.merchantQueryParams.h5Scheme,callbackType:t.callback_type||s.default.merchantQueryParams.callbackType,rootPath:t.root_path||s.default.merchantQueryParams.rootPath}),s.default.setEnvRuntime(t.runtime||"production"),s.default.setFromSDK(t.fromSDK||"0");var a=t.tmplIds||"";if(a)try{s.default.setTmplIds(JSON.parse(a))}catch(e){(0,l.reportDetailJsError)("tmplIds 入参异常",{queryUrlParams:t})}try{this.pageCustomData.standardParam=t.standardParam;var r=JSON.parse(t.standardParam||"{}");s.default.setPayMemberId(r.payMemberId||"")}catch(e){(0,l.reportDetailJsError)("业务入参 standardParam 通过 JSON.parse 转换失败",{error:n.default.formatError(e)},"error")}},fetchPageData:function(){var e=this,a=n.default.getOrigin()+"/cashier/dispatcher";s.default.payMemberId&&(a=a+"?member_id="+s.default.payMemberId),(0,o.default)(a,t({},s.default.commonParams,s.default.staticData,{tradeno:s.default.tradeno,pay_token:s.default.payToken})).then((function(t){e.addEventListeners();var a=t.cashier_info,r=t.cashier_type,o=a[r]||{},s=o.subject,n=o.total_fee,c=o.expire_time,u=o.current_time,d=o.order_info,f=o.pay_info,p=o.bonus,y=void 0===p?{}:p;e.setData({bonus:y,showPage:!0,originTotalFee:n,bonusUseSwitch:y.bonusUseSwitch,orderData:{subject:s,total_fee:n,final_fee:n,expire_time:c,current_time:u,order_info:d}},(function(){e.reportTTIPoint()})),i.default.setCashierType(r),e.autoDirectpayFun(f,y),e.filterWxjspay(f),e.filterECNYPay(f),e.filterCreditPay(f),e.pageCustomData.hasReported||(e.pageCustomData.hasReported=!0,(0,l.reportMetric)(P)),(0,l.reportMetric)(m)})).catch((function(t){e.callbackSpecialStorage(t.code,t.message),(0,u.handleCommonError)(t)}))},reportTTIPoint:function(){var e=s.default.commonParams.app_id,t=q[e];t?(0,l.reportPoint)(t,Date.now()-this.pageCustomData.speedStartTime):(0,l.reportPoint)(U,Date.now()-this.pageCustomData.speedStartTime)},filterWxjspay:function(e){var t=e.filter((function(e){return e.pay_type===M}));t.length>0?this.setData({wxPayInfo:t[0]}):(a.default.emit(I,{show:!0,selected:!0,wxUsable:!1}),(0,l.reportDetailAjaxError)("收银台首页未下发微信支付,请尽快排查",{payInfo:e}))},filterECNYPay:function(e){var t=e.filter((function(e){return e.pay_type===E}));if(t.length>0){var a,r=t[0]||{},o=r.banklist_page||{},s=o.banklist||[],i=s.find((function(e){return e.selected}))||s[0],c=n.default.getProp(i,["discounts","no_balance","reduce"],0);a=this.data.originTotalFee-c>0?(this.data.originTotalFee-c).toFixed(2):0,this.setData({showECNYPay:!0,ecnyWalletInfo:o,selectedBank:i,bankLength:s.length,ecnyPayInfo:{name:r.name||"",status:r.status||-1,pay_type:r.pay_type||"",status_info:r.status_info||"",exceed_desc:r.exceed_desc||"",icon:r.icon||""},ecnyOrderInfo:{totalFee:a}}),(0,l.reportMetric)(D)}},filterCreditPay:function(e){var t=e.filter((function(e){return e.pay_type===F}));if(t.length>0){var a=t[0]||{};this.setData({showCreditPay:!0,creditPayInfo:a}),(0,l.reportMetric)(k)}},addEventListeners:function(){this.bonusSwitchListener(),this.showMTPayListener(),this.changePayTypeListener(),this.showMTPayPasswordVerifyListener()},showMTPayListener:function(){var e=this;a.default.on(I,(function(t){e.setData({showMTPay:t.show,wxUsable:t.wxUsable}),t.show&&t.selected&&a.default.emit(O,x)}))},changePayTypeListener:function(){var e=this;a.default.on(O,(function(t){e.setData({selectedPayType:t,manualChangePayType:!0}),a.default.emit(N,t===x||t===E)}))},bonusSwitchListener:function(){var e=this;a.default.on(R,(function(t){var a=Math.round(100*(e.data.originTotalFee-e.data.bonus.bonusReduce))/100;a<=.01&&(a=.01);var r=t.switchStatus?a:e.data.originTotalFee,o=e.data.originTotalFee!==r;e.setData({eventSwitchResponse:!0,bonusUseSwitch:t.switchStatus,"orderData.showTotalFee":o,"orderData.final_fee":r})}))},showMTPayPasswordVerifyListener:function(){var e=this;a.default.on(W,(function(a){e.setData({showPassVerify:a.show,cashdeskInfo:a.cashdeskInfo,transInfo:t({},n.default.getProp(a.cashdeskInfo,["trans_info"],{}),{bonusUseSwitch:e.data.bonusUseSwitch})})}))},autoDirectpayFun:function(e,t){var a=e.length,r=this.filterPayInfoArray(e,M),o=1===a&&1===r.length,s=n.default.isValidObject(t),i=!(s&&t.bonusReduce<=0)&&t.bonusUseSwitch,c=!0;0===this.filterPayInfoArray(e,E).length&&(c=!1);var u=!0;0===this.filterPayInfoArray(e,F).length&&(u=!1),!this.data.degradeMode&&(o&&!s||o&&s&&i||a>1&&1===r.length&&!c&&!u)&&this.submitPay()},filterPayInfoArray:function(e,t){return e.filter((function(e){return e.pay_type===t&&(e.status===B.normal||e.status===B.unstable)}))},triggerCloseECNYWallet:function(){this.setData({showECNYWallet:!1})},triggerShowPassVerify:function(){this.setData({showPassVerify:!0,showECNYWallet:!1})},triggerClosePassVerify:function(){this.setData({showPassVerify:!1})},triggerSetSelectedBank:function(e){var t=this;this.setData({selectedBank:e.detail.selectedBank,showECNYWallet:!1}),wx.showLoading({title:"加载中"}),setTimeout((function(){wx.hideLoading(),t.triggerShowPassVerify(),t.requestThirdDirectpay()}),300)},triggerSetECNYOrderInfo:function(e){this.setData({ecnyOrderInfo:e.detail.ecnyOrderInfo})},triggerShowECNYWallet:function(){n.default.getProp(this.data,["ecnyWalletInfo","banklist"],[]).length<2||this.setData({showECNYWallet:!0,showPassVerify:!1})},triggerVerifySuccess:function(){this.requestThirdDirectpay(s.default.verifyToken)},submitPay:function(){(0,c.moduleClick)("b_pay_oy0os0td_mc");var e=this.data.selectedPayType;e===x?this.degradeToICashier():e===F?this.requestMTPay():this.requestThirdDirectpay(),(0,c.moduleClick)("b_5l4Io")},requestMTPay:function(){var e=this,t=this.data.selectedPayType;if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0;var a={pay_type:t,ext_param:s.default.merchantQueryParams.extParam,outer_business_data:s.default.merchantQueryParams.extParam};this.data.bonusUseSwitch&&(a.bonus_reduce_switchs=1,a.payExtendParams=JSON.stringify({bonus_reduce_switchs:1})),i.default.initMTPay(a,(function(t){e.showPassVerify&&e.setData({showPassVerify:!1}),e.paySuccessAction(t)}),(function(){e.resetThrottle()})),(0,l.reportMetric)(_,{payType:this.data.selectedPayType})}},requestThirdDirectpay:function(){var e=this,a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0;var r=t({},s.default.commonParams,s.default.staticData,{tradeno:s.default.tradeno,pay_token:s.default.payToken,pay_type:this.data.selectedPayType});if(this.data.selectedPayType===E){var i=n.default.getProp(this.data,["selectedBank","card_info","token_id"],"");r.token_id=i,a&&(r.verify_token=a,r.cashticket_code=n.default.getProp(this.data.selectedBank,["discounts","no_balance","cashticket_code"],""),r.campaign_id=n.default.getProp(this.data.selectedBank,["discounts","no_balance","campaign_id"],""))}this.data.bonusUseSwitch&&(r.bonus_reduce=this.data.bonus.bonusReduce.toString());var d=n.default.getOrigin()+"/cashier/directpay";s.default.payMemberId&&(d=d+"?member_id="+s.default.payMemberId),(0,o.default)(d,r).then((function(t){e.data.selectedPayType===E?(e.resetThrottle(),a?e.paySuccessAction(t):e.callECNYPay(t)):e.data.selectedPayType===M&&e.callWXPayment(t),(0,c.systemCheck)("b_pay_gh8rhzi0_sc"),(e.data.selectedPayType===M||e.data.selectedPayType===E&&a)&&(0,l.reportMetric)(g,{payType:e.data.selectedPayType})})).catch((function(t){e.resetThrottle(),e.callbackSpecialStorage(t.code,t.message),(0,u.handleCommonError)(t),t.level!==u.CommonErrorLevel.MODAL_EXIT&&t.level!==u.CommonErrorLevel.EXIT&&e.data.selectedPayType===M&&e.failToShowMTPay()})),(0,l.reportMetric)(_,{payType:this.data.selectedPayType})}},callECNYPay:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=n.default.urlParse(e.verify_url).orderNo||"";s.default.setOrderNo(t),this.triggerShowPassVerify()},callWXPayment:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if("alipaywap"===t.pay_type)return(0,l.reportDetailJsError)("非预期流程，收银台下发alipaywap，线下忽略此报错"),void(t.promotion?this.paySuccessAction(t):(0,f.subscribeHandler)(this.paySuccessAction,t));var a={};try{a=JSON.parse(t.url)}catch(e){return void(0,l.reportDetailJsError)("收银台 directpay JSON.parse 转换失败",{error:n.default.formatError(e),url:t.url},"error")}delete a.appId,a.success=function(){t.promotion?e.paySuccessAction(t):(0,f.subscribeHandler)(e.paySuccessAction,t)},a.fail=function(t){(0,l.reportMetric)(T,t),"requestPayment:fail:cancel"===t.errMsg||"requestPayment:fail cancel"===t.errMsg||"requestPayment:fail user close qrcode"===t.errMsg?(s.default.setPayResultInfo(Y.cancel,V.wx,t),(0,l.reportMetric)(v,{result:"cancel"})):(e.failToShowMTPay(),s.default.setPayResultInfo(Y.fail,V.wx,t),(0,l.reportMetric)(v,{result:"fail"}),(0,l.reportDetailJsError)("收银台支付失败",{error:t}))},a.complete=function(t){e.resetThrottle()},wx.requestPayment(a)},paySuccessAction:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};a.default.emit(Q),this.submitCallback(e),(0,c.moduleClick)("b_293fe8or"),(0,l.reportMetric)(b,{payType:this.data.selectedPayType}),(0,l.reportMetric)(v,{result:"success",payType:this.data.selectedPayType}),(0,l.reportMetric)(w,{result:"success",payType:this.data.selectedPayType})},resetThrottle:function(){this.pageCustomData.throttlePayBtn=!1},failToShowMTPay:function(){a.default.emit(I,{show:!0,selected:!1,wxUsable:!0}),this.setData({degradeMode:!0})},submitCallback:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(this.setData({alreadySucceed:!0}),s.default.setPayResultInfo(Y.success,V.wx),e.promotion){s.default.setPromotion(e.promotion);var t=(s.default.merchantQueryParams.rootPath||"")+"/finance-pay/pages/promotion/index?tradeno="+s.default.tradeno;(0,u.redirectToCurrMiniprogram)(t)}else"navigateBack"!==s.default.merchantQueryParams.callbackType?s.default.isSameMiniprogram?(0,u.redirectToCurrMiniprogram)(s.default.merchantQueryParams.callbackPath):(0,u.backOtherMiniprogram)(s.default.tradeno,!0):(0,u.backMiniprogram)()},checkParams:function(e){["tradeno","pay_token","callback_app_id","callback_path","from"].forEach((function(t){e[t]||(y&&wx.showModal({content:"接入参数错误 "+t+" 字段未传",success:function(e){e.confirm},confirmText:"知道了",showCancel:!1}),(0,l.reportDetailJsError)("接入参数错误 "+t+" 未传",{params:e}))})),"0"===s.default.fromSDK&&(0,l.reportDetailJsError)("[H5]收银台业务接入参数",{params:e})},degradeToICashier:function(){if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0,(0,l.reportMetric)(_,{payType:x});var e={auth:"v2",token:s.default.commonParams.token,tradeno:s.default.tradeno,pay_token:s.default.payToken,pay_success_url:s.default.merchantQueryParams.callbackPath,nb_app:s.default.staticData.nb_app,nb_location:s.default.commonParams.nb_location,nb_ci:s.default.commonParams.nb_ci,openid:s.default.commonParams.openid,app_id:s.default.commonParams.app_id,nb_uuid:s.default.commonParams.nb_uuid,ext_param:s.default.merchantQueryParams.extParam,outer_business_data:s.default.merchantQueryParams.extParam,degrade_ext_param:this.pageCustomData.standardParam,degradeFromMiniprogramSDK:1,callback_type:s.default.merchantQueryParams.callbackType},t={tradeno:s.default.tradeno,from:s.default.merchantQueryParams.from},a=n.default.getOrigin()+"/i/cashier/show/index?"+n.default.stringify(e);this.pageCustomData.callICashier=!0;var r="/finance-pay/pages/h5/index?weburl="+encodeURIComponent(a)+"&"+n.default.stringify(t);s.default.merchantQueryParams.rootPath&&(r=""+s.default.merchantQueryParams.rootPath+r),(0,u.redirectToCurrMiniprogram)(r)}},removeResultStorageSync:function(){wx.removeStorageSync(A)},callbackSpecialStorage:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";"117003"===e?s.default.setPayResultInfo(Y.success,V.mt):s.default.setPayResultInfo(Y.fail,V.mt,{message:t+"("+e+")"})},triggerSetPayResultInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};s.default.setPayResultInfo(e.detail.payResultStatus,e.detail.resultSouceType,e.detail.errorMessage)},getFingerPrint:function(){return new Promise((function(e,t){try{p.finger.then((function(t){t.finger.g((function(t){e(t||"")}))}))}catch(e){t(e)}}))}})}();
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/index.js'});require("finance-pay/pages/cashier/index.js");$gwx50_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_12 || [];
function gz$gwx50_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_12=true;
var x=['./finance-pay/pages/debug/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_12_1()
var eDD=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
eDD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/debug/index.wxml'] = [$gwx50_XC_12, './finance-pay/pages/debug/index.wxml'];else __wxAppCode__['finance-pay/pages/debug/index.wxml'] = $gwx50_XC_12( './finance-pay/pages/debug/index.wxml' );
	;__wxRoute = "finance-pay/pages/debug/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/debug/index.js";define("finance-pay/pages/debug/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(t[n]=a[n])}return t},a=t(require("./@fdfe/mp-cashier")),n=t(require("../../common/ajax")),i=t(require("../../common/util")),r=require("../../business/common-callback"),u=getApp(),o="/finance-pay/pages/debug/result";Page({data:{testClass:"test-btn",cashierLoadOptions:"",inputData:{runtime:0,productName:"微信小程序测试订单",payFeeCent:"12",expireTime:0,sellerId:"",callback_type:"redirectTo",callback_path:o,callback_app_id:"wxde8ac0a21135c07d",from:"demo_test",h5_scheme:"/index/pages/h5/h5?weburl=",auto_pay:!1,ext_param:"",outer_business_data:"",tradeno:"",pay_token:"",extraInfo:'{"useOfflinePay":1}',tmplIds:"c1lqmZ2DoFiri5kqXqYxkK-m-5g9EwtblY_Q3FYiDoU,28dFHYoxp9GenuZlb4bY3eerRT_L0CQ6p2J_Tn_nP6U,oiy8aKLjwuhOMLGOtIy-fqA0aN4PI8KIFWhNot3GSLU",swimlane:""},staticData:{riskParam:'{"partner":10}',productDesc:"test",subSellerName:"子商户名称-测试",orderTitle:"订单展示标题",productUrl:"",noLogin:0,noLoginUserId:0,distAccountInfo:"",poiId:"",orderInfo:'{"block_count":3,"block":[{"type":"type_1","title":"航班信息","content":[{"item_name":"北京 <=> 上海","item_value":null},{"item_name":"6月2日 周四 07:25xxxxxxxxx 首都T2-虹桥T2","item_value":null},{"item_name":"6月5日 周日 15:55 虹桥T2-首都T2","item_value":null}]},{"type":"type_1","title":"乘机人信息","content":[{"item_name":"张小山（成人票）","item_value":null},{"item_name":"身份证：000000000000000","item_value":null},{"item_name":"联系人：小王","item_value":null},{"item_name":"手机：13888888888","item_value":null}]},{"type":"type_2","title":"航班信息","content":[{"item_name":"成人票X1","item_value":"Y380"},{"item_name":"机建+燃油X1","item_value":"Y50"},{"item_name":"往返航意外险X2","item_value":"Y20"}]},{"type":"type_2","title":"航班信息","content":[{"item_name":"成人票X1","item_value":"Y380"},{"item_name":"机建+燃油X1","item_value":"Y50"},{"item_name":"往返航意外险X2","item_value":"Y20"}]}]}',dealInfo:'{"city":10,"menus":[{"menu_id":3760392078,"menu_price":0.0},{"menu_id":3760392090,"menu_price":53.9}],"outlet_id":10342216,"poiId":0,"type":1000}',nb_app:"weixin",payType:"wxjspay",runtimeList:["test","staging","production"]},loginData:{}},onLoad:function(t){var e=this;u.mtpay=a.default.mtpay,u.login().then(function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function n(i,r){try{var u=e[i](r),o=u.value}catch(t){return void a(t)}if(!u.done)return Promise.resolve(o).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(o)}("next")}))}}(regeneratorRuntime.mark((function a(){var n,i,r,o,c,l,s,m,p;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=t.mtUserId,i=t.token,r=u.$user.openId,o=u.$uuid,c=u.appId,l=u.$systemInfo||{},s=u.models.location.get()||{},0!==Object.keys(s).length){a.next=10;break}return a.next=9,u.models.location.fetch();case 9:s=a.sent;case 10:m=s.locationCity&&s.locationCity.id||1,p=u.$location||{},e.setData({loginData:{token:i,userid:n,openId:r,appId:c,nb_uuid:o,nb_ci:m,nb_location:p?(p.orig_latitude||p.latitude||0)+"_"+(p.orig_longitude||p.longitude||0):"0_0",wxSDKVersion:l.SDKVersion,system:l.system}});case 13:case"end":return a.stop()}}),a,e)}))))},orderForm:function(t){var a=t.detail.value;this.setData({inputData:a});var n=e({},this.data.inputData,this.data.loginData,this.data.staticData);if(n.sellerId||delete n.sellerId,"page"===a.radioGroup)this.enterFinancePayPage(n);else{var i=u.mtpay&&u.mtpay.requestFinancePaySDKInfo()||"";this.enterFinancePaySDK(e({},i,n))}},enterFinancePayPage:function(t){var a=this,u=this.data.staticData.runtimeList[this.data.inputData.runtime];(0,n.default)(i.default.getOrigin(u)+"/demo/genorder",e({},t)).finally((function(){})).then((function(t){a.setData({"inputData.tradeno":t.tradeNo,"inputData.pay_token":t.payToken,"inputData.callback_path":o+"?tradeno="+t.tradeNo+"&runtime="+a.data.staticData.runtimeList[a.data.inputData.runtime]},(function(){var t=a.data.inputData.tmplIds,n=[];t&&(n=t.split(","));var r=e({},a.data.inputData,{runtime:u,tmplIds:JSON.stringify(n)});wx.navigateTo({url:"../cashier/index?"+i.default.stringify(r),success:function(t){},fail:function(t){},complete:function(t){}})}))})).catch((function(t){(0,r.handleCommonError)(t)}))},enterFinancePaySDK:function(t){var a=this,c=this.data.staticData.runtimeList[this.data.inputData.runtime];(0,n.default)(i.default.getOrigin(c)+"/demo/quickpay",e({},t)).then((function(t){a.setData({"inputData.tradeno":t.tradeNo,"inputData.pay_token":t.payToken,"inputData.callback_path":o+"?tradeno="+t.tradeNo+"&runtime="+a.data.staticData.runtimeList[a.data.inputData.runtime]},(function(){var n=a.data.inputData.tmplIds,i=[];n&&(i=n.split(","));var r=e({},a.data.inputData,{runtime:c,tmplIds:JSON.stringify(i),productInfo:t.productInfo,success:function(t){"navigateBack"===a.data.inputData.callback_type&&wx.navigateTo({url:a.data.inputData.callback_path,success:function(t){},fail:function(t){},complete:function(t){}})},fail:function(t){},cancel:function(t){}});u.mtpay.requestFinancePayment(r)}))})).catch((function(t){(0,r.handleCommonError)(t)}))},runtimeChange:function(t){var e=t.detail.value;this.setData({"inputData.runtime":e})}})}();
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/debug/index.js'});require("finance-pay/pages/debug/index.js");$gwx50_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_13 || [];
function gz$gwx50_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_13=true;
var x=['./finance-pay/pages/debug/result.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_13_1()
var oFD=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oFD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/debug/result.wxml'] = [$gwx50_XC_13, './finance-pay/pages/debug/result.wxml'];else __wxAppCode__['finance-pay/pages/debug/result.wxml'] = $gwx50_XC_13( './finance-pay/pages/debug/result.wxml' );
	;__wxRoute = "finance-pay/pages/debug/result";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/debug/result.js";define("finance-pay/pages/debug/result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var i=require("../../common/initialize");Page({onLoad:function(n){(0,i.init)(n)}})}();
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/debug/result.js'});require("finance-pay/pages/debug/result.js");$gwx50_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_14 || [];
function gz$gwx50_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_14=true;
var x=['./finance-pay/pages/h5/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_14_1()
var oHD=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oHD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/h5/index.wxml'] = [$gwx50_XC_14, './finance-pay/pages/h5/index.wxml'];else __wxAppCode__['finance-pay/pages/h5/index.wxml'] = $gwx50_XC_14( './finance-pay/pages/h5/index.wxml' );
	;__wxRoute = "finance-pay/pages/h5/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/h5/index.js";define("finance-pay/pages/h5/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var a=Object.assign||function(e){for(var a=1;a<arguments.length;a++){var t=arguments[a];for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}return e},t=require("../../common/initialize"),n=e(require("../../common/env")),r=require("../../common/monitor"),s=e(require("../../common/constants")),o=s.default.cashierTypeForBusiness,i=s.default.payResult,c=s.default.payTypeForBusiness;Page({data:{weburl:""},customPageData:{hasMessage:!1},onLoad:function(e){(0,t.h5Init)(e),(0,r.reportMetric)("miniprogram_h5_onload_start");var a=decodeURIComponent(e.weburl);this.setData({weburl:a},(function(){(0,r.reportMetric)("miniprogram_h5_onload_end")}))},handleWebviewMessage:function(e){var a=e.detail.data,t=a&&a.length&&a[a.length-1];t.payResultStatus&&(this.customPageData.hasMessage=!0,this.callbackSDKPay(t.payResultStatus,{cashierType:o.standardH5Cashier,resultSouceType:t.resultSouceType,message:t.message||""}))},onUnload:function(){this.customPageData.hasMessage||this.callbackSDKPay(i.cancel,{cashierType:o.standardH5Cashier,resultSouceType:c.mt})},callbackSDKPay:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=getApp();r.financePay&&r.financePay.callbackSDKPay&&r.financePay.callbackSDKPay(e,a({},t,{tradeNo:n.default.tradeno}))}})}();
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/h5/index.js'});require("finance-pay/pages/h5/index.js");$gwx50_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_15 || [];
function gz$gwx50_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'promotion-container tiny'])
Z([[7],[3,'payType']])
Z([[7],[3,'haveDiscount']])
Z([[2,'&&'],[[7],[3,'haveDiscount']],[[7],[3,'showDiscountDetail']]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_15=true;
var x=['./finance-pay/pages/promotion/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_15_1()
var cJD=e_[x[0]].j
var hKD=_n('view')
_rz(z,hKD,'class',0,e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,1,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,2,e,s,gg)){cMD.wxVkey=1
}
var oND=_v()
_(hKD,oND)
if(_oz(z,3,e,s,gg)){oND.wxVkey=1
}
oLD.wxXCkey=1
cMD.wxXCkey=1
oND.wxXCkey=1
_(r,hKD)
_ic(x[1],e_,x[0],e,s,r,gg);
cJD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/promotion/index.wxml'] = [$gwx50_XC_15, './finance-pay/pages/promotion/index.wxml'];else __wxAppCode__['finance-pay/pages/promotion/index.wxml'] = $gwx50_XC_15( './finance-pay/pages/promotion/index.wxml' );
	;__wxRoute = "finance-pay/pages/promotion/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/promotion/index.js";define("finance-pay/pages/promotion/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function a(a){return a&&a.__esModule?a:{default:a}}var t=require("../../common/monitor"),e=require("../../common/initialize"),n=a(require("../../common/env")),o=require("../../common/analytics"),r=a(require("../../common/util")),i=require("../../business/common-callback"),s=a(require("../../common/constants")),c=require("../../business/subscribe"),l=s.default.CASHIER_TYPE_FOR_BUSINESS;Page({data:{extParam:"",tradeno:"",shareInfo:{title:"享美食，爱玩乐，看电影",path:"/index/pages/mt/mt",imageUrl:"https://p0.meituan.net/scarlett/aac9305d09153ea6f2eb518446e40ebc53551.png"},haveDiscount:"",pageTitle:"",finalMoney:"",discount:"",showDiscountDetail:!1,hasCallback:!1,completeBtnThrottle:!1},onLoad:function(a){(0,t.reportMetric)("miniprogram_promotion_onload_start"),(0,e.init)(a),this.setData({extParam:n.default.merchantQueryParams.extParam,tradeno:n.default.tradeno},(function(){(0,t.reportMetric)("miniprogram_promotion_onload_end")}));var i=n.default.promotion,s=r.default.getProp(i,["dynamicLayout","jsData","transInfo","reduceDetail","text"],"");this.setData({haveDiscount:s,pageTitle:r.default.getProp(i,["dynamicLayout","jsData","transInfo","pageTitle"],""),finalMoney:r.default.getProp(i,["dynamicLayout","jsData","transInfo","finalMoney"],"").replace("¥",""),discount:r.default.getProp(i,["dynamicLayout","jsData","transInfo","reduceDetail","reducePage"],[]),payType:r.default.getProp(i,["dynamicLayout","jsData","transInfo","payTypeDesc"],"")}),s&&(0,o.moduleView)("b_pay_qbnjpkgd_mv",{tradeNo:n.default.tradeno})},onShow:function(){(0,o.pageView)("c_pay_szt8xg33",{tradeNo:n.default.tradeno})},onShareAppMessage:function(){return this.data.shareInfo},customShareInfo:function(a){var t=Object.assign(this.data.shareInfo,a.detail);this.setData({shareInfo:t})},triggerDetail:function(){(0,o.moduleClick)("b_pay_qbnjpkgd_mc",{tradeNo:n.default.tradeno,type:this.data.showDiscountDetail?"收起详情":"展开详情"});var a=!this.data.showDiscountDetail;this.setData({showDiscountDetail:a})},callbackSDKPayFun:function(){if(!this.data.hasCallback){var a=n.default.payResultInfo,t=a.payResultStatus,e=a.resultSouceType,o=n.default.subscribeMessage,r={resultSouceType:e,cashierType:l.standardMiniprogramCashier};Object.keys(o).length>0&&(r.subscribeMessage=o),this.data.hasCallback=!0,(0,i.callbackSDKPay)(t,r)}},completeBtnHandler:function(){var a=this;this.data.completeBtnThrottle||(this.data.completeBtnThrottle=!0,(0,c.subscribeHandler)((function(){a.data.completeBtnThrottle=!1,a.callbackTypeHanler()})))},callbackTypeHanler:function(){if("navigateBack"===n.default.merchantQueryParams.callbackType)(0,i.backMiniprogram)(this.callbackSDKPayFun);else{var a=n.default.merchantQueryParams.callbackPath||"";(0,i.redirectToCurrMiniprogram)(a)}},onUnload:function(){this.callbackSDKPayFun()}})}();
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/promotion/index.js'});require("finance-pay/pages/promotion/index.js");