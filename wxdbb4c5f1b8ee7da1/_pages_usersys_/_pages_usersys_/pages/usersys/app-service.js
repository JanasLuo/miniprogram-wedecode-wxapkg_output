var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/usersys/userhome/fans.json'] = {"navigationBarTextStyle":"black","navigationBarBackgroundColor":"#fff","enablePullDownRefresh":true,"usingComponents":{"tab":"../../../components/tab/index","exception":"../../../components/exception/index"}};
		__wxAppCode__['pages/usersys/userhome/index.json'] = {"navigationBarTitleText":"个人主页","navigationBarTextStyle":"white","navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"customnavigation":"../../../components/navigation/index","exception":"../../../components/exception/index"}};
		__wxAppCode__['pages/usersys/userinfo/index.json'] = {"navigationBarTitleText":"我的资料","usingComponents":{"yoda-slider":"../../../components/yoda-sdk/component/slider/slider"}};
		__wxAppCode__['pages/usersys/userinfo/interests.json'] = {"navigationBarTitleText":"兴趣爱好","usingComponents":{}};
		__wxAppCode__['pages/usersys/userinfo/nickname.json'] = {"navigationBarTitleText":"修改昵称","usingComponents":{}};
		__wxAppCode__['pages/usersys/userinfo/signature.json'] = {"navigationBarTitleText":"修改个性签名","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/usersys/userhome/fans.wxml"]=["./footer.wxml","./pages/usersys/userhome/components/_fans-list.wxml",];__WXML_DEP__["./pages/usersys/userhome/index.wxml"]=["./footer.wxml","./pages/usersys/userhome/components/_feed-list.wxml",];__WXML_DEP__["./pages/usersys/userinfo/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/usersys/userinfo/interests.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/usersys/userinfo/nickname.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/usersys/userinfo/signature.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21 || [];
function gz$gwx21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_1)return __WXML_GLOBAL__.ops_cached.$gwx21_1
__WXML_GLOBAL__.ops_cached.$gwx21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fans-list'])
Z([[2,'&&'],[[7],[3,'list']],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'vipType']],[1,0]])
Z([[2,'&&'],[[7],[3,'hasMore']],[[6],[[7],[3,'list']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_1);return __WXML_GLOBAL__.ops_cached.$gwx21_1
}
function gz$gwx21_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_2)return __WXML_GLOBAL__.ops_cached.$gwx21_2
__WXML_GLOBAL__.ops_cached.$gwx21_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feed-list'])
Z([[2,'&&'],[[7],[3,'feedList']],[[2,'==='],[[6],[[7],[3,'feedList']],[3,'length']],[1,0]]])
Z([3,'index'])
Z([[7],[3,'feedList']])
Z(z[2])
Z([3,'feed'])
Z([[6],[[7],[3,'item']],[3,'commentId']])
Z([3,'feed-comment'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'score']],[1,0]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'text']],[[6],[[7],[3,'item']],[3,'commentText']]])
Z([[6],[[7],[3,'item']],[3,'ipLocName']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_2);return __WXML_GLOBAL__.ops_cached.$gwx21_2
}
__WXML_GLOBAL__.ops_set.$gwx21=z;
__WXML_GLOBAL__.ops_init.$gwx21=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/usersys/userhome/components/_fans-list.wxml','./pages/usersys/userhome/components/_feed-list.wxml'];d_[x[0]]={}
d_[x[0]]["fans-list"]=function(e,s,r,gg){
var z=gz$gwx21_1()
var b=x[0]+':fans-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/usersys/userhome/components/_fans-list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,4,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,2,fE,e,s,gg,oD,'item','index','index')
}
var xC=_v()
_(r,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["feed-list"]=function(e,s,r,gg){
var z=gz$gwx21_2()
var b=x[1]+':feed-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/usersys/userhome/components/_feed-list.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('view')
_rz(z,cI,'class',5,cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,6,cF,fE,gg)){oJ.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',7,cF,fE,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,8,cF,fE,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,9,cF,fE,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,aL)
}
var lK=_v()
_(cI,lK)
if(_oz(z,10,cF,fE,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,3,oD,e,s,gg,xC,'item','index','index')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx21_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userhome/components/_fans-list.wxml'] = [$gwx21, './pages/usersys/userhome/components/_fans-list.wxml'];else __wxAppCode__['pages/usersys/userhome/components/_fans-list.wxml'] = $gwx21( './pages/usersys/userhome/components/_fans-list.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userhome/components/_feed-list.wxml'] = [$gwx21, './pages/usersys/userhome/components/_feed-list.wxml'];else __wxAppCode__['pages/usersys/userhome/components/_feed-list.wxml'] = $gwx21( './pages/usersys/userhome/components/_feed-list.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/usersys/userhome/scripts/_user-home-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getUserCode=function(){var t=(e.getUser()||{}).token;return e.request().get("/sns/user/userCode.json").header({token:t}).query({channelId:e.channelId}).host("api").end().then((function(e){return e.body&&e.body.data||{}}))},exports.userProfile=function(n){var r=e.getUser()||{},o=r.token,s=r.userId;return e.request().get("/sns/user/v2/profile.json").header({token:o}).query({userCode:n,userId:s,channelId:t}).host("api").end().then((function(e){return e&&e.body&&e.body.data||{}}))},exports.ugcCount=function(){var n=e.getUser()||{},r=n.token,o="/review/user/"+n.userId+"/v1/ugcCount.json";return e.request().get(o).header({token:r,channelId:t,"content-type":"application/json;charset=UTF-8"}).host("api").end().then((function(e){return e&&e.body&&e.body.data||{}}))},exports.feedList=function(n,r){var o=e.getUser()||{},s=o.token,u=o.userId,d="/sns/user/"+u+"/v3/feed.json";return e.request().get(d).header({token:s,"content-type":"application/json;charset=UTF-8"}).query({userId:u,offset:n,limit:r,channelId:t,timestamp:+new Date}).host("api").end().then((function(e){return e&&e.body&&e.body.data||{}}))},exports.fansList=function(n,r){var o=e.getUser()||{},s=o.token,u=o.userId;return e.request().get("/sns/user/fanslist.json").header({token:s}).query({channelId:t,userId:u,offset:n,limit:r}).host("api").end().then((function(e){return e&&e.body||{}}))},exports.followList=function(n,r){var o=e.getUser()||{},s=o.token,u=o.userId;return e.request().get("/sns/user/followlist.json").header({token:s}).query({channelId:t,userId:u,offset:n,limit:r}).host("api").end().then((function(e){return e&&e.body||{}}))},exports.deleteViewed=function(n){var r=e.getUser()||{},o=r.token,s=r.userId,u="/review/user/movie/"+n+"/viewed.json";return e.request().delete(u).header({token:o,channelId:t}).query({userId:s}).host("api").end().then((function(e){return e&&e.body||{}}))},exports.delCollect=function(t){var n=(e.getUser()||{}).token;return e.request().post("/maoyansh/myshow/ajax/newFavor/cancelFavor").header("content-type","application/json").query({token:n,sellChannel:7}).send({favorType:1,favorId:t}).end().then((function(e){return e&&e.body||{}}))},exports.delCollectComment=function(t){var n=(e.getUser()||{}).token;return e.request().post("/comment/remove").host("yanchu").header({token:n,"content-type":"application/json;charset=UTF-8"}).send({commentId:t}).ta().end().then((function(e){return e&&e.body||{}}))};var e=getApp(),t=e.channelId}();
},{isPage:false,isComponent:false,currentFile:'pages/usersys/userhome/scripts/_user-home-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/usersys/userinfo/_constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=[{name:"信息技术",items:["互联网","IT","通信","游戏"]},{name:"金融保险",items:["投资","股票基金","保险","银行","信托担保"]},{name:"商业服务",items:["咨询","贸易","美容保健","家政服务","旅游","餐饮酒店","娱乐休闲","批发零售","汽车"]},{name:"建筑地产",items:["房地产","建筑","物业","装修"]},{name:"工程制造",items:["机械制造","生物医药","食品","服装","能源","化工"]},{name:"交通运输",items:["航空","铁路","航运船舶","公共交通","物流运输"]},{name:"文化传媒",items:["媒体出版","设计","广告创意","动漫","公关会展","摄影"]},{name:"娱乐体育",items:["影视","运动体育","音乐","模特"]},{name:"公共事业",items:["医疗","教育","科研","政府机关","公益机构","农林牧渔"]},{name:"学生",items:["学生"]},{name:"其他",items:["其他"]}],m=[],t=e[0].items;e.forEach((function(e){m.push(e.name)}));var i=[m,t];module.exports={occupations:e,genderList:["男","女"],marriageList:["单身","热恋中","已婚","为人父母"],occupationList:i}}();
},{isPage:false,isComponent:false,currentFile:'pages/usersys/userinfo/_constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/usersys/userinfo/script/_updateUserInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t=require("../../../../scripts/md5"),a=require("../../../../scripts/utils");module.exports={updateUserInfo:function(r){var s=this,o=r.wxUserInfo,n=void 0===o?{}:o,i=r.wxCode,p=void 0===i?"":i,c=r.callback,u=n.rawData,d=void 0===u?"":u,v=n.signature,f=void 0===v?"":v,g=n.iv,m=void 0===g?"":g,w=n.encryptedData,x=void 0===w?"":w,h=a.stringConcat(e.appName,"sdwasxacax",d,p,f,m,e.$user.token);h=t(h),e.request().post("/api/account/v1/updateweappuserinfo").proxyhost("usercenter").send({sign:h,code:p,appName:e.appName,rawData:d,signature:f,encryptedData:x,iv:m,token:e.$user.token}).end().then((function(e){a.safeGet(e,"body").error?(s.toast(e.error.message||"获取登录信息失败，请稍后重试"),c&&c()):c&&c(d)})).catch((function(e){s.toast(e.message||"获取登录信息失败，请稍后重试"),c&&c()}))}}}();
},{isPage:false,isComponent:false,currentFile:'pages/usersys/userinfo/script/_updateUserInfo.js'});$gwx21_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_0 || [];
function gz$gwx21_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoad'])
Z([[6],[[7],[3,'exception']],[3,'errMsg']])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z([[6],[[7],[3,'exception']],[3,'visible']])
Z([[7],[3,'index']])
Z([3,'selectTabEvent'])
Z([3,'no-active'])
Z([3,'active-class'])
Z([3,'tab-class'])
Z([3,'tab-number'])
Z([[7],[3,'tabs']])
Z([3,'title-text'])
Z([[9],[[8],'list',[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[[7],[3,'fansList']],[[7],[3,'followList']]]],[[8],'hasMore',[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[[7],[3,'fansMore']],[[7],[3,'hasMore']]]]])
Z([3,'fans-list'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_0=true;
var x=['./pages/usersys/userhome/fans.wxml','./components/_fans-list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_0_1()
var oD=e_[x[0]].i
var fE=e_[x[0]].j
_ai(oD,x[1],e_,x[0],1,1)
var cF=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,cF)
var hG=_mz(z,'tab',['activeIndex',4,'bind:selectTabEvent',1,'noActiveClass',2,'specialActiveClass',3,'tabClass',4,'tabNumberClass',5,'tabs',6,'tilteClass',7],[],e,s,gg)
_(r,hG)
var oH=_v()
_(r,oH)
var cI=_oz(z,13,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],1,428)
_ic(x[2],e_,x[0],e,s,r,gg);
oD.pop()
fE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userhome/fans.wxml'] = [$gwx21_XC_0, './pages/usersys/userhome/fans.wxml'];else __wxAppCode__['pages/usersys/userhome/fans.wxml'] = $gwx21_XC_0( './pages/usersys/userhome/fans.wxml' );
	;__wxRoute = "pages/usersys/userhome/fans";__wxRouteBegin = true;__wxAppCurrentFile__="pages/usersys/userhome/fans.js";define("pages/usersys/userhome/fans.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),a=require("./scripts/_user-home-api"),s=[{name:"粉丝",num:0},{name:"关注",num:0}];t.MoviePage({data:{offset:0,limit:10,hasMore:!1,fansOffset:0,fanLimit:10,fansHasMore:!1,tabs:s,exception:{visible:!1,type:0,errMsg:""}},onLoad:function(t){var a=t.title,s=t.index;wx.setNavigationBarTitle({title:a}),this.getFansList(),this.getFollowList(),this.setData({index:Number(s),exception:{visible:!1,type:0,errMsg:""}})},selectTabEvent:function(t){this.setData({index:t.detail.index})},getFansList:function(t){var i=this;a.fansList(this.data.fansOffset,this.data.fanLimit).then((function(a){var e=i.formatList(a.data.list);s[0].num=a.paging.total;var n=t?[]:i.data.fansList||[];i.setData({fansList:n.concat(e),fansOffset:i.data.fansOffset+i.data.fansLimit,fansHasMore:a.paging.hasMore,tabs:s}),wx.stopPullDownRefresh()})).catch((function(t){i.errorHandlder(t)}))},getFollowList:function(t){var i=this;a.followList(this.data.offset,this.data.limit).then((function(a){var e=i.formatList(a.data.list);s[1].num=a.paging.total;var n=t?[]:i.data.followList||[];i.setData({followList:n.concat(e),offset:i.data.offset+i.data.limit,hasMore:a.paging.hasMore,tabs:s}),wx.stopPullDownRefresh()})).catch((function(t){i.errorHandlder(t)}))},onReachBottom:function(){this.data.fansHasMore&&0===this.data.index&&this.getFansList(),this.data.hasMore&&1===this.data.index&&this.getFollowList()},onPullDownRefresh:function(){0===this.data.index&&(this.setData({fansOffset:0}),this.getFansList(!0)),1===this.data.index&&(this.setData({offset:0}),this.getFollowList(!0))},formatList:function(a){return a.forEach((function(a){a.avatarurl=t.img(a.avatarurl,100,100)})),a},errorHandlder:function(t){this.reportError(t),t&&"networkError"===t.errType?this.setData({exception:{visible:!0,type:2,errMsg:"网络开小差"}}):this.setData({exception:{visible:!0,type:1,errMsg:"抱歉，好像迷路了"}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/usersys/userhome/fans.js'});require("pages/usersys/userhome/fans.js");$gwx21_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_1 || [];
function gz$gwx21_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'backImageStyle']])
Z([3,'customNavigtaion'])
Z([[7],[3,'navigationBgColor']])
Z([[7],[3,'isTop']])
Z([[7],[3,'navigationText']])
Z([[7],[3,'navigationTextStyle']])
Z([3,'onLoad'])
Z([[6],[[7],[3,'exception']],[3,'errMsg']])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z([[6],[[7],[3,'exception']],[3,'visible']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'user']],[[7],[3,'shows']]],[[7],[3,'feedList']]])
Z([a,[3,'home '],[[2,'?:'],[[2,'&&'],[[7],[3,'feedList']],[[2,'==='],[[6],[[7],[3,'feedList']],[3,'length']],[1,0]]],[1,'bg-color'],[1,'']]])
Z([3,'home-header flex flex-column'])
Z([3,'onTapNavi'])
Z([3,'home-header-userinfo flex flex-row flex-middle'])
Z([3,'/pages/usersys/userinfo/index'])
Z([3,'userinfo-content'])
Z([3,'flex flex-row flex-middle'])
Z([[6],[[7],[3,'user']],[3,'genderImg']])
Z([[2,'>'],[[6],[[7],[3,'user']],[3,'vipType']],[1,0]])
Z([[6],[[7],[3,'user']],[3,'ipLocName']])
Z([[7],[3,'shows']])
Z(z[21])
Z([3,'index'])
Z([[2,'!'],[[2,'==='],[[7],[3,'index']],[1,3]]])
Z([3,'home-dynamic'])
Z([[8],'feedList',[[7],[3,'feedList']]])
Z([3,'feed-list'])
Z([[2,'&&'],[[7],[3,'hasMore']],[[6],[[7],[3,'feedList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_1=true;
var x=['./pages/usersys/userhome/index.wxml','components/_feed-list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_1_1()
var tM=e_[x[0]].i
var eN=e_[x[0]].j
_ai(tM,x[1],e_,x[0],1,1)
var oP=_mz(z,'customnavigation',['navBgImage',-1,'showBackImage',-1,'backImageStyle',0,'id',1,'navBgColor',1,'navBgImgColor',2,'navigationText',3,'navigationTextStyle',4],[],e,s,gg)
_(r,oP)
var xQ=_mz(z,'exception',['bindrefresh',6,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(r,xQ)
var bO=_v()
_(r,bO)
if(_oz(z,10,e,s,gg)){bO.wxVkey=1
var oR=_n('view')
_rz(z,oR,'class',11,e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',12,e,s,gg)
var hU=_mz(z,'view',['catchtap',13,'class',1,'data-url',2],[],e,s,gg)
var oV=_n('view')
_rz(z,oV,'class',16,e,s,gg)
var oX=_n('view')
_rz(z,oX,'class',17,e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,18,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(oX,aZ)
if(_oz(z,19,e,s,gg)){aZ.wxVkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,20,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
_(hU,oV)
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,21,e,s,gg)){cT.wxVkey=1
var t1=_v()
_(cT,t1)
var e2=function(o4,b3,x5,gg){
var f7=_v()
_(x5,f7)
if(_oz(z,24,o4,b3,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
return x5
}
t1.wxXCkey=2
_2z(z,22,e2,e,s,gg,t1,'item','index','index')
}
cT.wxXCkey=1
_(oR,fS)
var c8=_n('view')
_rz(z,c8,'class',25,e,s,gg)
var o0=_v()
_(c8,o0)
var cAB=_oz(z,27,e,s,gg)
var oBB=_gd(x[0],cAB,e_,d_)
if(oBB){
var lCB=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
o0.wxXCkey=3
oBB(lCB,lCB,o0,gg)
gg.f=cur_globalf
}
else _w(cAB,x[0],1,2856)
var h9=_v()
_(c8,h9)
if(_oz(z,28,e,s,gg)){h9.wxVkey=1
}
h9.wxXCkey=1
_(oR,c8)
_(bO,oR)
}
_ic(x[2],e_,x[0],e,s,r,gg);
bO.wxXCkey=1
tM.pop()
eN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userhome/index.wxml'] = [$gwx21_XC_1, './pages/usersys/userhome/index.wxml'];else __wxAppCode__['pages/usersys/userhome/index.wxml'] = $gwx21_XC_1( './pages/usersys/userhome/index.wxml' );
	;__wxRoute = "pages/usersys/userhome/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/usersys/userhome/index.js";define("pages/usersys/userhome/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../user/static/_user"),t=require("../../../scripts/movie"),o=require("./scripts/_user-home-api"),n=require("../../../scripts/utils"),r=getApp(),i=r.getUser(),a=require("../../../scripts/date2"),s=require("../../../scripts/icons"),c=[["看过电影","想看电影"],["看过电视剧","想看电视剧"],["看过综艺","想看综艺"]],l=["超烂啊","超烂啊","超烂啊","比较差","比较差","一般般","一般般","比较好","比较好","棒极了","完美"],u="#ffffff",d="#000000";r.MoviePage({data:{isTop:!0,navigationText:"",navigationBgColor:"",navigationTextStyle:"",backImageStyle:u,defaultSignature:"这个同学有点懒，还没有写简介哦~",offset:0,limit:10,hadMore:!1,exception:{visible:!1,type:0,errMsg:""}},onLoad:function(){this.setData({exception:{visible:!1,type:0,errMsg:""}}),r.$user.token&&this.loginAfter(),wx.showShareMenu()},onShow:function(){this.getUserProfile()},loginAfter:function(){this.getUserProfile(),this.getUgcCount(),this.getFeedList()},getUserProfile:function(){var e=this,t=i.userCode;t?this.userData(t):(0,o.getUserCode)().then((function(t){var o=(t||{}).userCode,n=void 0===o?"":o;e.userData(n)})).catch((function(t){e.errorHandlder(t)}))},userData:function(t){var i=this;(0,o.userProfile)(t).then((function(t){var o=r.getUser().wxUserInfo,a=o.avatarUrl,c=o.nickName;t.avatarUrl=r.img(a||(0,n.safeGet)(r,"$user.avatarUrl")||t.avatarurl||e.defaultValue.defaultAvatar,102,102),t.nickName=c||(0,n.safeGet)(r,"$user.nickName")||t.nickName||e.defaultValue.nickName,1===t.gender&&(t.genderImg=e.defaultValue.genderImg.male),2===t.gender&&(t.genderImg=e.defaultValue.genderImg.female),t.userLevel>0&&(t.levelpath=s.levelNums["lv"+t.userLevel+"-blackfont"]),t.fansNums=[{num:i.convertNum(t.fansNum),text:"粉丝"},{num:i.convertNum(t.followNum),text:"关注"},{num:i.convertNum(t.assistNum),text:"获得的赞"}],i.setData({user:t})})).catch((function(e){i.errorHandlder(e)}))},convertNum:function(e){return e>=1e7?e="999w+":e>=1e5&&(e=e%1e4==0?e/1e4+"w":(e/1e4).toFixed(1)+"w"),e},getUgcCount:function(){var e=this;(0,o.ugcCount)().then((function(t){var o=[{name:"电影",count:t.movieCount},{name:"演出",count:t.showCount},{name:"电视剧",count:t.tvCount},{name:"综艺",count:t.varietyShowCount}];e.setData({shows:o})})).catch((function(t){e.errorHandlder(t)}))},getFeedList:function(e){var t=this,n=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];(0,o.feedList)(this.data.offset,this.data.limit).then((function(o){t.loading(n);var i=o.feedList,s=o.paging;i.forEach((function(e){switch(e.days=new a(e.created).toString("T"),e.type){case 51:e.title="想看演出";break;case 53:e.title="看过演出";break;case 52:e.title="想看赛事";break;case 54:e.title="看过赛事"}e.score&&(e.starArray=r.star(e.score),e.scoreText=l[2*e.score]),e.movie&&(2===e.type||14===e.type?e.title=c[e.movie.type][0]:e.title=c[e.movie.type][e.type],e.movieType=e.movie.type,e.imgUrl=r.img(e.movie.imageUrl,108,152),e.category=e.movie.category,e.movie.source&&e.movie.durationInMins?e.source=e.movie.source.concat("/"+e.movie.durationInMins+"分钟"):e.source=e.movie.source,e.movieId=e.movie.id,e.name=e.movie.name,e.linkUrl=e.movie.url),e.show&&(e.imgUrl=r.img(e.show.imageUrl,108,152),e.releaseTime=e.show.releaseTime,e.show.city&&e.show.venue?e.venue=e.show.city.concat("/"+e.show.venue):e.venue=e.show.city||e.show.venue,e.showId=e.show.id,e.name=e.show.name,e.linkUrl=e.show.url)}));var u=e?[]:t.data.feedList||[];t.setData({feedList:u.concat(i),offset:t.data.offset+t.data.limit,hasMore:s.hasMore,feedTotal:s.total}),t.loading(!1),wx.stopPullDownRefresh()})).catch((function(e){t.loading(!1),t.errorHandlder(e)}))},errorHandlder:function(e){this.reportError(e),e&&"networkError"===e.errType?this.setData({exception:{visible:!0,type:2,errMsg:"网络开小差"}}):this.setData({exception:{visible:!0,type:1,errMsg:"抱歉，好像迷路了"}})},onPageScroll:function(){this.onListenerFeedList()},onListenerFeedList:function(){var e=this;wx.createSelectorQuery().selectAll(".home-header-fans").boundingClientRect().exec((function(t){if(!t[0]||!t[0].length)return!1;t[0][0].top<89?(e.setData({navigationText:"个人主页",isTop:!1,navigationBgColor:u,navigationTextStyle:"color: "+d+"; font-family: PingFangSC-Medium;",backImageStyle:"border-left-color:"+d+";border-bottom-color:"+d}),wx.setNavigationBarColor({frontColor:d,backgroundColor:u})):(e.setData({isTop:!0,navigationText:"",navigationTextStyle:"",backImageStyle:u}),wx.setNavigationBarColor({frontColor:u,backgroundColor:d}))}))},onReachBottom:function(){this.data.hasMore&&this.getFeedList(!1,!1)},onPullDownRefresh:function(){this.setData({offset:0}),this.getUgcCount(),this.getFeedList(!0,!1)},deleteModal:function(e){var t=this,o=e.currentTarget.dataset,n=o.movieId,r=o.type,i=o.movieType,a=o.commentId,s=o.showId,c="您的记录将被删除";1!==r&&51!==r&&52!==r||(c="您的想看记录也将被删除"),14===r&&(c="您的看过记录也将被删除"),2!==r&&53!==r||(c="您的评分和评论也将被删除"),wx.showModal({title:"是否删除动态",content:c,confirmText:"删除",success:function(e){e.confirm&&l()}});var l=function(){1===r&&n?t.deleteWish(n,i):2===r&&a?t.deleteComment(a):14===r?t.deleteViewed(n):51===r||52===r?t.delCollect(s):53!==r&&54!==r||t.delCollectComment(a)}},deleteWish:function(e,o){var n=this;(0,t.movieWish)({method:"delete",movieId:e,type:o,showst:0}).then((function(t){(t.data||{}).id===e?(n.toast("已取消想看"),n.onPullDownRefresh()):n.toast("啊哦，系统出错了，请重新再试")})).catch((function(e){n.reportError(e)}))},deleteComment:function(e){var o=this;(0,t.delComment)(e).then((function(t){var n=t||{},r=n.id,i=n.success;r===e&&i?o.onPullDownRefresh():o.toast("啊哦，系统出错了，请重新再试")})).catch((function(e){o.reportError(e)}))},deleteViewed:function(e){var t=this;(0,o.deleteViewed)(e).then((function(e){e.data.success?t.onPullDownRefresh():t.toast("啊哦，系统出错了，请重新再试")})).catch((function(e){t.reportError(e)}))},delCollect:function(e){var t=this;(0,o.delCollect)(e).then((function(e){e&&200===e.code&&e.success?t.onPullDownRefresh():t.toast("啊哦，系统出错了，请重新再试")})).catch((function(e){t.reportError(e)}))},delCollectComment:function(e){var t=this;(0,o.delCollectComment)(e).then((function(e){e&&200===e.code&&e.data?t.onPullDownRefresh():t.toast("啊哦，系统出错了，请重新再试")})).catch((function(e){t.reportError(e)}))},onShareAppMessage:function(){}})}();
},{isPage:true,isComponent:true,currentFile:'pages/usersys/userhome/index.js'});require("pages/usersys/userhome/index.js");$gwx21_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_2 || [];
function gz$gwx21_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[7],[3,'canIChangeProfileAndNickname']])
Z([[2,'!'],[[7],[3,'canIChangeProfileAndNickname']]])
Z([3,'form-field-border'])
Z([[7],[3,'canIUseGetUserProfile']])
Z([[7],[3,'showAvatarToast']])
Z([[2,'==='],[[7],[3,'mobile']],[1,'待完善']])
Z([[2,'!'],[[7],[3,'modalHidden']]])
Z([[7],[3,'showLogoutModal']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_2=true;
var x=['./pages/usersys/userinfo/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_2_1()
var tEB=e_[x[0]].j
var bGB=_n('view')
_rz(z,bGB,'class',0,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,1,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,2,e,s,gg)){xIB.wxVkey=1
var hMB=_n('view')
_rz(z,hMB,'class',3,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,4,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,5,e,s,gg)){cOB.wxVkey=1
}
oNB.wxXCkey=1
cOB.wxXCkey=1
_(xIB,hMB)
}
var oJB=_v()
_(bGB,oJB)
if(_oz(z,6,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(bGB,fKB)
if(_oz(z,7,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(bGB,cLB)
if(_oz(z,8,e,s,gg)){cLB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
_(r,bGB)
var eFB=_v()
_(r,eFB)
if(_oz(z,9,e,s,gg)){eFB.wxVkey=1
var oPB=_mz(z,'yoda-slider',['bind:sliderEvent',10,'id',1,'title',2],[],e,s,gg)
_(eFB,oPB)
}
_ic(x[1],e_,x[0],e,s,r,gg);
eFB.wxXCkey=1
eFB.wxXCkey=3
tEB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userinfo/index.wxml'] = [$gwx21_XC_2, './pages/usersys/userinfo/index.wxml'];else __wxAppCode__['pages/usersys/userinfo/index.wxml'] = $gwx21_XC_2( './pages/usersys/userinfo/index.wxml' );
	;__wxRoute = "pages/usersys/userinfo/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/usersys/userinfo/index.js";define("pages/usersys/userinfo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e},t=require("../../user/static/_user"),a=getApp(),i=require("../../../scripts/config"),s=a.require("scripts/date2"),r=require("../../../scripts/store"),n=require("../../../scripts/user"),o=require("../../../scripts/utils"),c=require("./script/_updateUserInfo").updateUserInfo,u=require("./_constant"),d=u.occupations,l=u.occupationList,h=u.genderList,f=u.marriageList;a.MoviePage({data:{apiEnv:i.getEnv(),isSupervip:!0,address:null,genderList:h,marriageList:f,gender:{text:"待完善",value:0,img:""},marriage:{text:"待完善",value:0},occupation:{text:"待完善",value:[0,0]},occupationList:l,detailInfo:"待完善",cityName:"待完善",mobile:"待完善",birthday:"待完善",signature:"待完善",authorizeAddress:!0,modalHidden:!0,showAuthorizeButton:!0,showAvatarToast:!1,showLogoutModal:!1,canIUseGetUserProfile:!1,canIChangeProfileAndNickname:!1},val_cid:"c_wlhook4w",onShow:function(){this.setData({debug:a.$debug});var e=r.get("isInterests"),t=r.get("isSignature"),i=r.get("isNickName");(e||t||i)&&this.initUser(!1);var s=this.data.cityName;if(a.$location.city&&a.$location.city.nm){var n=a.$location.city.nm;s!=n&&this.setData({cityName:n})}},onLoad:function(e){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function i(s,r){try{var n=t[s](r),o=n.value}catch(e){return void a(e)}if(!n.done)return Promise.resolve(o).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(o)}("next")}))}}(regeneratorRuntime.mark((function e(){var i,s,n;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.updateCode(),t.initUser(!0),r.set("isInterests",!1),r.set("isSignature",!1),r.set("isNickName",!1),wx.getUserProfile?(i=a.getPropSafely("$systemInfo.SDKVersion",a),s=o.compareVersion(i,"2.24.4")>-1,n=o.compareVersion(i,"2.10.4")>-1,t.setData({canIChangeProfileAndNickname:s,canIUseGetUserProfile:n})):t.refreshWxSetting(),e.next=8,require.async("../../../pages/reviewsub/scripts/_uploadImage").catch((function(e){t.reportError(e)}));case 8:t._uploadImage=e.sent;case 9:case"end":return e.stop()}}),e,t)})))()},refreshWxSetting:function(){var e=this;a.getSetting().then((function(t){e.setData({showAuthorizeButton:!t.authSetting["scope.userInfo"]})}))},onChooseAvatar:function(t){var i=this,s=o.safeGet(t,"detail.avatarUrl"),r=this;s?this._uploadImage(s).then((function(t){var s=a.img(t,{w:200,h:200}),n={wxUserInfo:{rawData:JSON.stringify({avatarUrl:s})},wxCode:"",callback:r.updateUserInfoCallback.bind(i)};wx.login({success:function(t){c.call(r,e({},n,{wxCode:t.code}))},fail:function(){c.call(r,n)},timeout:2e3})})).catch((function(e){r.reportError(e)})):this.toast("请选择头像")},getUserProfile:function(){var e=this,t=this;this.stats("b_movie_26x0byal_mc"),wx.getUserProfile({lang:"zh_CN",desc:"更新用户头像和昵称",success:function(a){a.errMsg&&"getUserProfile:ok"!==a.errMsg?t.stats("b_movie_vsdqczol_mc"):(t.stats("b_movie_necxz0rr_mc"),e.refreshUserInfo(a))},fail:function(e){t.stats("b_movie_vsdqczol_mc")}})},refreshUserInfo:function(e){var t=this,a=this.data.canIUseGetUserProfile,i=this;this.loading(!0),this.stats("b_movie_26x0byal_mc"),e.detail&&e.detail.errMsg&&this.stats("getUserInfo:ok"===e.detail.errMsg?"b_movie_necxz0rr_mc":"b_movie_vsdqczol_mc");var s=function(s){s?a||e.userInfo?c.call(i,{wxUserInfo:e,wxCode:s,callback:i.updateUserInfoCallback.bind(t)}):wx.getUserInfo({withCredentials:!0,success:function(e){c.call(i,{wxUserInfo:e,wxCode:s,callback:i.updateUserInfoCallback.bind(t)})},fail:function(){callBack()}}):callBack()};wx.login({success:function(e){s(e.code)},fail:function(){callBack()},timeout:2e3})},updateUserInfoCallback:function(i){if(i){i="string"==typeof i?JSON.parse(i):i,this.refreshWxSetting();var s=i,r=s.avatarUrl,n=void 0===r?t.defaultValue.defaultAvatar:r,o=s.nickName,c=a.getUser(),u=c.wxUserInfo.userInfo;u.nickName=o||u.nickName||t.defaultValue.nickName,u.avatarUrl=n||u.avatarUrl||t.defaultValue.avatarUrl;var d=e({},c,{wxUserInfo:e({},u,{userInfo:u})});a.saveUser(d),this.initUser(!1),this.toast("头像更新成功")}this.loading(!1)},bindMobileTap:function(e){var t=this,i=e.detail.errMsg,s=(e.currentTarget||{}).dataset,r=(s=void 0===s?{}:s).val_bid;if(r&&this.stats(r),"getPhoneNumber:ok"===i){this.setMetric("getPhoneNumber",1,{type:"userinfo"}),this.stats("b_movie_ckymqwlc_mc");this.closeModal(),n.changePhoneNumber(e,function(e){a.updateCode();var i=e.data,s=void 0===i?{}:i,r=e.success,o=s.mobile,c=void 0===o?"":o,u=s.message,d=void 0===u?"":u;r&&c?(t.toast("手机号换绑成功"),s&&n.setMobile(c,1),t.setData({mobile:c})):t.toast(d||"手机号换绑失败")}.bind(this))}else this.stats("b_movie_2kw7hnrh_mc")},itemCancel:function(e){var t=e.target.dataset.type,a=e.target.dataset.val_bid;switch(this.stats(a),t){case"gender":this.stats("b_movie_oocuh1u6_mc");break;case"occupation":this.stats("b_movie_bl4vcpze_mc");break;case"marriage":this.stats("b_movie_hpsttx85_mc");break;case"birthday":this.stats("b_movie_wkrfceuw_mc")}},itemTap:function(e){var a=e.target.dataset.type,i=e.target.dataset.val_bid,s=e.detail.value;this.stats(i);var r={},n={},o=["birthday","gender"].join(",").indexOf(a)>=0,c=this.data,u=c.genderList,d=c.occupationList,l=c.marriageList,h=c.occupation;switch(a){case"gender":n.gender={text:u[s],value:s,img:0===Number(s)?t.defaultValue.genderImg.male:1==Number(s)?t.defaultValue.genderImg.female:""},this.stats("b_movie_a3gcoima_mc",{custom:{content:n.gender.text}}),r={gender:"男"===n.gender.text?1:2};break;case"occupation":var f=d[1][h.value[1]];n.occupation={text:f,value:h.value},this.stats("b_movie_fgpl6evx_mc",{custom:{name:n.occupation.text}}),r={occupation:f};break;case"marriage":n.marriage={text:l[s],value:s},this.stats("b_movie_a1m5ic30_mc",{custom:{content:n.marriage.text}}),r={marriage:n.marriage.text};break;case"birthday":var m=s;n.birthday=m,this.stats("b_movie_ss6e23vv_mc",{custom:{time:n.birthday}}),r={birthday:m}}this.setData(n),o?this.saveUser(r):this.saveExtInfo(r)},cityTap:function(e){var t="待完善"===this.data.cityName?"定位失败，请手动选择城市":"";a.goto("/pages/citys/citys?warn="+t)},onInterestTap:function(e){this.jumpInterest=!0,this.onTapNavi(e)},occupationColumnTap:function(e){var t=this.data,a=t.occupationList,i=t.occupation,s=e.detail.column,r=e.detail.value;i.value[s]=e.detail.value,0===e.detail.column&&(a[1]=d[r].items),this.setData({occupationList:a,occupation:i})},opensettingTap:function(e){e.detail.authSetting["scope.address"]?this.setData({authorizeAddress:!0}):this.setData({authorizeAddress:!1})},addressTap:function(e){var t=this;wx.authorize({scope:"scope.address",success:function(){t.setData({authorizeAddress:!0}),wx.chooseAddress({success:function(e){t.saveAddress(e)},complete:function(e){}})},fail:function(e){t.setData({authorizeAddress:!1})}})},getWxUser:function(){var e=this.data.mobile,t=a.getUser(),i=a.getUser().wxUserInfo.userInfo;return{nickName:i.nickName,avatarUrl:i.avatarUrl,gender:i.gender,mobile:t.mobile?t.mobile:e,mobileType:t.mobileType||"",userId:t.userId,token:t.token,openId:t.openId}},loadUser:function(t){var i=this,s=this.getWxUser(),r="/user/"+s.userId+"/profile";this.getData(r,{channelId:a.channelId},(function(t){var a=t.data.user,r=i.fixUserInfo(s,a);i.setData(e({},r))})),t&&this.getAddress(),a.request().get("/api/account/v1/getUserInfoByToken").header({token:a.$user.token,"content-type":"application/x-www-form-urlencoded"}).host("usercenter").end().then((function(e){var t=e.body.data||{};i.setData({showAvatarToast:0===t.avatarType})})).catch(this.handleError.bind(this))},initUser:function(e){var t=this;a.$user.token?this.loadUser(e):a.checkLogin({success:function(){t.loadUser(e)}})},fixUserInfo:function(e,i){var r=i.marriage,n=i.occupation,o=i.gender,c=this.data.marriage,u=this.data.gender,h=this.data.occupation;return f.forEach((function(e,t){e===r&&(c={text:e,value:t})})),u=1===o?{text:"男",value:0,img:t.defaultValue.genderImg.male}:{text:"女",value:1,img:t.defaultValue.genderImg.female},d.forEach((function(e,t){e.items.forEach((function(e,a){e===n&&(h={text:e,value:[t,a]},l[1]=d[t].items)}))})),i.birthday>0&&(e.birthday=new s(i.birthday+72e5).toString("yyyy-MM-dd")),e.marriage=c,e.gender=u,e.occupation=h,e.occupationList=l,e.interest=i.interest?i.interest.toString().replace(/,/g,"、"):"待完善",i.tmpSignature?e.signature=i.tmpSignature||"待完善":e.signature=i.signature||"待完善",a.$location.city&&a.$location.city.nm&&(e.cityName=a.$location.city.nm),e},isNotNull:function(e){return void 0!==e},getAddress:function(){var e=this,t={channelId:a.channelId};this.getData("/user/address.json",t,(function(t){var a=t.data.address;if(a&&a.length>0){var i=a[0];e.setData({address:i,detailInfo:""})}}))},saveUser:function(e){var t=e.nickName,i=e.gender,s=e.birthday,r={token:a.$user.token,channelId:a.channelId};this.isNotNull(t)&&(r.nickName=t),this.isNotNull(i)&&(r.gender=i),this.isNotNull(s)&&(r.birthday=new Date(s).valueOf()),this.saveData("/user/info",r,(function(e){}))},saveAddress:function(e){var t=this,a=this.data.address,i={username:e.userName,province:e.provinceName,city:e.cityName,district:e.countyName,detail:e.detailInfo,postcode:e.postalCode,phone:e.telNumber,provinceId:0,cityId:0,districtId:0},s=!0;null!==a&&(s=i.username!==a.username||i.province!==a.province||i.city!==a.city||i.district!==a.district||i.postcode!==a.postcode||this.getDesenMobile(i.phone)!==this.getDesenMobile(a.phone)||i.detail!==a.detail),s&&this.saveData("/user/address.json",i,(function(e){var a=e.data.address;a&&a.id>0&&t.setData({address:a,detailInfo:""})}))},getDesenMobile:function(e){return e.replace(/(\d{3})\d{4}(\d{4})$/,"$1****$2")},saveExtInfo:function(e){var t=e.occupation,a=e.marriage,i=e.interest,s={};this.isNotNull(t)&&(s.occupation=t),this.isNotNull(a)&&(s.marriage=a),this.isNotNull(i)&&(s.interest=i),this.saveData("/user/ext/info",s,(function(e){}))},saveData:function(t,i,s){var r=this;a.request().post("/sns"+t).header({uuid:a.$uuidV2,token:a.$user.token}).send(e({},i,{channelId:a.channelId})).host("api").end().then((function(e){try{var t=e.body;t.ret<0||!t.data?r.toast(t.msg||(t.msg?"操作失败, code "+t.msg:"操作失败")):s(t)}catch(e){r.reportError(e)}})).catch(this.handleError.bind(this))},getData:function(t,i,s){var r=this;a.request().get("/sns"+t).header({uuid:a.$uuidV2,token:a.$user.token}).query(e({},i)).host("api").decrawler().then((function(e){try{var t=e.body;t.ret<0||!t.data?r.toast(t.msg||(t.msg?"操作失败, code "+t.msg:"操作失败")):s(t)}catch(e){r.reportError(e)}})).catch(this.handleError.bind(this))},closeModal:function(){this.setData({modalHidden:!0})},modalShow:function(){this.setData({modalHidden:!1})},showUserLogoutModal:function(){this.stats("view","b_movie_51rpnbkf_mv"),this.setData({showLogoutModal:!0})},closeLogoutModal:function(){this.setData({showLogoutModal:!1})},userLogout:function(){a.logout(),a.set("user-logout",!0,{expires:7776e3});var e=a.$location.city;e&&a.overseasCityIdList.includes(e.id)?wx.navigateBack({delta:2}):wx.reLaunch({url:"/pages/user/index"})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/usersys/userinfo/index.js'});require("pages/usersys/userinfo/index.js");$gwx21_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_3 || [];
function gz$gwx21_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_3=true;
var x=['./pages/usersys/userinfo/interests.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_3_1()
var aRB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
aRB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userinfo/interests.wxml'] = [$gwx21_XC_3, './pages/usersys/userinfo/interests.wxml'];else __wxAppCode__['pages/usersys/userinfo/interests.wxml'] = $gwx21_XC_3( './pages/usersys/userinfo/interests.wxml' );
	;__wxRoute = "pages/usersys/userinfo/interests";__wxRouteBegin = true;__wxAppCurrentFile__="pages/usersys/userinfo/interests.js";define("pages/usersys/userinfo/interests.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var c in n)Object.prototype.hasOwnProperty.call(n,c)&&(e[c]=n[c])}return e},t=getApp(),n=require("../../../scripts/config"),c=require("../../../scripts/store");t.MoviePage({data:{apiEnv:n.getEnv(),isSupervip:!0,list:[[{name:"美食",checked:!1},{name:"动漫",checked:!1},{name:"摄影",checked:!1}],[{name:"电影",checked:!1},{name:"体育",checked:!1},{name:"财经",checked:!1}],[{name:"音乐",checked:!1},{name:"游戏",checked:!1},{name:"科技",checked:!1}],[{name:"旅游",checked:!1},{name:"文学",checked:!1},{name:"公益",checked:!1}],[{name:"汽车",checked:!1},{name:"时尚",checked:!1},{name:"宠物",checked:!1}]]},val_cid:"c_494i33q1",onShow:function(){var e=this;this.setData({debug:t.$debug}),t.$user.token?this.loginAfter():t.checkLogin({success:function(){e.loginAfter()}})},onLoad:function(e){var t=this;this.strInterests=e.query,this.strInterests.split("、").forEach((function(e){t.checkedItem(e)}))},loginAfter:function(){},checkedItem:function(e){var t=this.data.list,n=[];t.forEach((function(t){var c=[];t&&t.forEach((function(t){t.name===e&&(t.checked=!t.checked),c.push(t)})),n.push(c)})),this.setData({list:n})},getCheckedNames:function(){var e=[];return this.data.list.forEach((function(t){t.forEach((function(t){t.checked&&e.push(t.name)}))})),e.join(",")},itemTap:function(e){var t=e.target.dataset.name;this.checkedItem(t)},saveTap:function(e){var t=this.getCheckedNames(),n=this.strInterests,a=t.replace(/,/g,"、");this.saveExtInfo({interest:t,callback:function(){wx.navigateBack(),n!==a&&c.set("isInterests",!0)}})},isNotNull:function(e){return void 0!==e},saveExtInfo:function(e){var t=e.occupation,n=e.marriage,c=e.interest,a=e.callback,s={};this.isNotNull(t)&&(s.occupation=t),this.isNotNull(n)&&(s.marriage=n),this.isNotNull(c)&&(s.interest=c),this.saveData("/user/ext/info",s,(function(e){a&&a()}))},saveData:function(n,c,a){var s=this;t.request().post("/sns"+n).header({uuid:t.$uuidV2,token:t.$user.token}).send(e({},c,{channelId:t.channelId})).host("api").end().then((function(e){try{var t=e.body;t.ret<0||!t.data?s.toast(t.msg||(t.msg?"操作失败, code "+t.msg:"操作失败")):a(t)}catch(e){console.log(e)}})).catch(this.handleError.bind(this))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/usersys/userinfo/interests.js'});require("pages/usersys/userinfo/interests.js");$gwx21_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_4 || [];
function gz$gwx21_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_4=true;
var x=['./pages/usersys/userinfo/nickname.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_4_1()
var eTB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
eTB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userinfo/nickname.wxml'] = [$gwx21_XC_4, './pages/usersys/userinfo/nickname.wxml'];else __wxAppCode__['pages/usersys/userinfo/nickname.wxml'] = $gwx21_XC_4( './pages/usersys/userinfo/nickname.wxml' );
	;__wxRoute = "pages/usersys/userinfo/nickname";__wxRouteBegin = true;__wxAppCurrentFile__="pages/usersys/userinfo/nickname.js";define("pages/usersys/userinfo/nickname.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var a=1;a<arguments.length;a++){var t=arguments[a];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},a=getApp(),t=require("../../../scripts/utils").safeGet,i=require("../../../scripts/store"),n=require("./script/_updateUserInfo").updateUserInfo;a.MoviePage({data:{nickName:""},onLoad:function(e){var a=e.nickName,t=void 0===a?"":a;this.oldNickName=t,this.setData({nickName:t})},onInput:function(e){var a=t(e,"detail.value",""),i=0,n="",r=!0,s=!1,o=void 0;try{for(var c,u=a[Symbol.iterator]();!(r=(c=u.next()).done);r=!0){var l=c.value;if(i>=16)break;n+=l,i+=/[\u4E00-\u9FA5\u9FA6-\u9FCB]/g.test(l)?1:.5}}catch(e){s=!0,o=e}finally{try{!r&&u.return&&u.return()}finally{if(s)throw o}}this.setData({nickName:n})},onClearInput:function(){this.setData({nickName:""})},updateNickNameCallback:function(t){var n=this;if(t){var r=(t="string"==typeof t?JSON.parse(t):t).nickName,s=a.getUser(),o=s.wxUserInfo.userInfo;o.nickName=r||o.nickName||defaultValue.nickName;var c=e({},s,{wxUserInfo:e({},o,{userInfo:o})});a.saveUser(c),this.toast("昵称更新成功"),setTimeout((function(){wx.navigateBack(),n.oldNickName!==r&&i.set("isNickName",!0)}),500)}this.loading(!1)},updateNickName:function(a){var i=t(a,"detail.value").nickName,r=this;if(i.trim()){var s={wxUserInfo:{rawData:JSON.stringify({nickName:i})},wxCode:"",callback:r.updateNickNameCallback.bind(r)};wx.login({success:function(a){n.call(r,e({},s,{wxCode:a.code}))},fail:function(){n.call(r,s)},timeout:2e3})}else this.toast("请输入昵称")}})}();
},{isPage:true,isComponent:true,currentFile:'pages/usersys/userinfo/nickname.js'});require("pages/usersys/userinfo/nickname.js");$gwx21_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_5 || [];
function gz$gwx21_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_5=true;
var x=['./pages/usersys/userinfo/signature.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_5_1()
var oVB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oVB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userinfo/signature.wxml'] = [$gwx21_XC_5, './pages/usersys/userinfo/signature.wxml'];else __wxAppCode__['pages/usersys/userinfo/signature.wxml'] = $gwx21_XC_5( './pages/usersys/userinfo/signature.wxml' );
	;__wxRoute = "pages/usersys/userinfo/signature";__wxRouteBegin = true;__wxAppCurrentFile__="pages/usersys/userinfo/signature.js";define("pages/usersys/userinfo/signature.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n])}return t},a=getApp(),e=require("../../../scripts/store");a.MoviePage({data:{buttonColor:!1},onLoad:function(t){this.oldSignature=t.query,this.setData({signature:"待完善"===this.oldSignature?"":this.oldSignature,buttonColor:"待完善"!==t.query})},bindKeyInput:function(t){this.setData({signatureValue:t.detail.value,buttonColor:!!t.detail.value})},onClearInput:function(){this.setData({signature:"",buttonColor:!1})},saveTap:function(){var t=this.data.signatureValue||this.data.signature;if(t&&t.length<=20){var a=this.oldSignature;this.updateUserInfo({signature:t,callback:function(){wx.navigateBack(),a!==t&&e.set("isSignature",!0)}})}else this.toast("个性签名最多20个字")},updateUserInfo:function(t){var a=t.signature,e=t.callback,n={};void 0!==a&&(n.signature=a),this.saveData("/user/info",n,(function(){e&&e()}))},saveData:function(e,n,i){var s=this;a.request().post("/sns"+e).header({uuid:a.$uuidV2,token:a.$user.token}).send(t({channelId:a.channelId},n)).host("api").end().then((function(t){t&&t.body&&t.body.data?i():s.toast(t.msg||(t.msg?"操作失败, code "+t.msg:"操作失败"))})).catch(this.handleError.bind(this))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/usersys/userinfo/signature.js'});require("pages/usersys/userinfo/signature.js");