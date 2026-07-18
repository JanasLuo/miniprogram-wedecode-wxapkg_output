var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['publicPackage/pages/guide-contact-list/components/feed-swiper/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/guide-contact-list/components/group-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/guide-contact-list/index.json'] = {"usingComponents":{"feed-swiper":"./components/feed-swiper/index","app-tab-list":"/component/app-tab-list/index","pageLoading":"/component/common/page-loading/index","app-nodata":"/component/common/list-nodata/index","group-card":"./components/group-card/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/guide-contact/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"添加客服","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/guide-group-code/components/content-list/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/guide-group-code/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"加入车友群","usingComponents":{"app-nodata":"/component/common/list-nodata/index","content-list":"./components/content-list/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/select-car-model/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择车型","usingComponents":{"no-data":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/select-car-serie/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择车系","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/select-city/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择城市","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/select-oldcar/index.json'] = {"navigationStyle":"default","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/select-province/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择省份","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/select-quota-dealer/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择经销商","usingComponents":{"app-nodata":"/component/common/list-nodata/index","page-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/select-region/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择区县","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/selectBrand/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"品牌","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/selectCity/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择城市","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/selectDealer/dealer/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/selectDealer/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择经销商","usingComponents":{"page-loading":"/component/common/page-loading/index","dealer":"./dealer/index","tabs":"./tabs/index","list-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/selectDealer/tabs/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/selectMotoBrand/index.json'] = {"component":true,"usingComponents":{"page-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/selectMotoSpec/index.json'] = {"navigationBarTitleText":"选择车型","usingComponents":{"pageLoading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/selectProvince/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择省份","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/selectSeries/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择车系","usingComponents":{"app-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/selectSpec/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择车型","usingComponents":{"app-nodata":"/component/common/list-nodata/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/set/accountManage/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/set/index/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/set/logOff/index.json'] = {"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/set/privacySetting/index.json'] = {"usingComponents":{"auto-switch":"/component/auto-switch/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['publicPackage/pages/share-middle/zhuli/index.json'] = {"backgroundColorTop":"#db2f3f","backgroundColorBottom":"#db2f3f","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx1();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("publicPackage/cityData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.letterData=exports.cityDataDIC=exports.cityData=void 0;var i,e=exports.cityData=[{into:"A",list:[{id:34e4,name:"安徽",list:[{id:340100,name:"合肥"},{id:340200,name:"芜湖"},{id:340300,name:"蚌埠"},{id:340400,name:"淮南"},{id:340500,name:"马鞍山"},{id:340600,name:"淮北"},{id:340700,name:"铜陵"},{id:340800,name:"安庆"},{id:341e3,name:"黄山"},{id:341100,name:"滁州"},{id:341200,name:"阜阳"},{id:341300,name:"宿州"},{id:341500,name:"六安"},{id:341600,name:"亳州"},{id:341700,name:"池州"},{id:341800,name:"宣城"}]}]},{into:"B",list:[{id:11e4,name:"北京",list:[{id:110100,name:"北京"}]}]},{into:"C",list:[{id:5e5,name:"重庆",list:[{id:500100,name:"重庆"}]}]},{into:"F",list:[{id:35e4,name:"福建",list:[{id:350100,name:"福州"},{id:350200,name:"厦门"},{id:350300,name:"莆田"},{id:350400,name:"三明"},{id:350500,name:"泉州"},{id:350600,name:"漳州"},{id:350700,name:"南平"},{id:350800,name:"龙岩"},{id:350900,name:"宁德"}]}]},{into:"G",list:[{id:44e4,name:"广东",list:[{id:440100,name:"广州"},{id:440200,name:"韶关"},{id:440300,name:"深圳"},{id:440400,name:"珠海"},{id:440500,name:"汕头"},{id:440600,name:"佛山"},{id:440700,name:"江门"},{id:440800,name:"湛江"},{id:440900,name:"茂名"},{id:441200,name:"肇庆"},{id:441300,name:"惠州"},{id:441400,name:"梅州"},{id:441500,name:"汕尾"},{id:441600,name:"河源"},{id:441700,name:"阳江"},{id:441800,name:"清远"},{id:441900,name:"东莞"},{id:442e3,name:"中山"},{id:445100,name:"潮州"},{id:445200,name:"揭阳"},{id:445300,name:"云浮"}]},{id:45e4,name:"广西",list:[{id:450100,name:"南宁"},{id:450200,name:"柳州"},{id:450300,name:"桂林"},{id:450400,name:"梧州"},{id:450500,name:"北海"},{id:450600,name:"防城港"},{id:450700,name:"钦州"},{id:450800,name:"贵港"},{id:450900,name:"玉林"},{id:451e3,name:"百色"},{id:451100,name:"贺州"},{id:451200,name:"河池"},{id:451300,name:"来宾"},{id:451400,name:"崇左"}]},{id:52e4,name:"贵州",list:[{id:520100,name:"贵阳"},{id:520200,name:"六盘水"},{id:520300,name:"遵义"},{id:520400,name:"安顺"},{id:522300,name:"黔西南"},{id:522600,name:"黔东南"},{id:522700,name:"黔南"}]},{id:62e4,name:"甘肃",list:[{id:620100,name:"兰州"},{id:620200,name:"嘉峪关"},{id:620300,name:"金昌"},{id:620400,name:"白银"},{id:620500,name:"天水"},{id:620600,name:"武威"},{id:620700,name:"张掖"},{id:620800,name:"平凉"},{id:620900,name:"酒泉"},{id:621e3,name:"庆阳"},{id:621100,name:"定西"},{id:621200,name:"陇南"},{id:622900,name:"临夏"}]}]},{into:"H",list:[{id:46e4,name:"海南",list:[{id:460100,name:"海口"},{id:460200,name:"三亚"}]},{id:41e4,name:"河南",list:[{id:410100,name:"郑州"},{id:410200,name:"开封"},{id:410300,name:"洛阳"},{id:410400,name:"平顶山"},{id:410500,name:"安阳"},{id:410600,name:"鹤壁"},{id:410700,name:"新乡"},{id:410800,name:"焦作"},{id:410900,name:"濮阳"},{id:411e3,name:"许昌"},{id:411100,name:"漯河"},{id:411200,name:"三门峡"},{id:411300,name:"南阳"},{id:411400,name:"商丘"},{id:411500,name:"信阳"},{id:411600,name:"周口"},{id:411700,name:"驻马店"}]},{id:42e4,name:"湖北",list:[{id:420100,name:"武汉"},{id:420200,name:"黄石"},{id:420300,name:"十堰"},{id:420500,name:"宜昌"},{id:420600,name:"襄阳"},{id:420700,name:"鄂州"},{id:420800,name:"荆门"},{id:420900,name:"孝感"},{id:421e3,name:"荆州"},{id:421100,name:"黄冈"},{id:421200,name:"咸宁"},{id:421300,name:"随州"},{id:422800,name:"恩施"},{id:429004,name:"仙桃"},{id:429005,name:"潜江"},{id:429006,name:"天门"},{id:429021,name:"神农架"}]},{id:43e4,name:"湖南",list:[{id:430100,name:"长沙"},{id:430200,name:"株洲"},{id:430300,name:"湘潭"},{id:430400,name:"衡阳"},{id:430500,name:"邵阳"},{id:430600,name:"岳阳"},{id:430700,name:"常德"},{id:430800,name:"张家界"},{id:430900,name:"益阳"},{id:431e3,name:"郴州"},{id:431100,name:"永州"},{id:431200,name:"怀化"},{id:431300,name:"娄底"},{id:433100,name:"湘西"}]},{id:13e4,name:"河北",list:[{id:130100,name:"石家庄"},{id:130200,name:"唐山"},{id:130300,name:"秦皇岛"},{id:130400,name:"邯郸"},{id:130500,name:"邢台"},{id:130600,name:"保定"},{id:130700,name:"张家口"},{id:130800,name:"承德"},{id:130900,name:"沧州"},{id:131e3,name:"廊坊"},{id:131100,name:"衡水"}]},{id:23e4,name:"黑龙江",list:[{id:230100,name:"哈尔滨"},{id:230200,name:"齐齐哈尔"},{id:230300,name:"鸡西"},{id:230400,name:"鹤岗"},{id:230500,name:"双鸭山"},{id:230600,name:"大庆"},{id:230700,name:"伊春"},{id:230800,name:"佳木斯"},{id:230900,name:"七台河"},{id:231e3,name:"牡丹江"},{id:231100,name:"黑河"},{id:231200,name:"绥化"},{id:232700,name:"大兴安岭"}]}]},{into:"J",list:[{id:32e4,name:"江苏",list:[{id:320100,name:"南京"},{id:320200,name:"无锡"},{id:320300,name:"徐州"},{id:320400,name:"常州"},{id:320500,name:"苏州"},{id:320600,name:"南通"},{id:320700,name:"连云港"},{id:320800,name:"淮安"},{id:320900,name:"盐城"},{id:321e3,name:"扬州"},{id:321100,name:"镇江"},{id:321200,name:"泰州"},{id:321300,name:"宿迁"}]},{id:36e4,name:"江西",list:[{id:360100,name:"南昌"},{id:360200,name:"景德镇"},{id:360300,name:"萍乡"},{id:360400,name:"九江"},{id:360500,name:"新余"},{id:360600,name:"鹰潭"},{id:360700,name:"赣州"},{id:360800,name:"吉安"},{id:360900,name:"宜春"},{id:361e3,name:"抚州"},{id:361100,name:"上饶"}]},{id:22e4,name:"吉林",list:[{id:220100,name:"长春"},{id:220200,name:"吉林"},{id:220300,name:"四平"},{id:220400,name:"辽源"},{id:220500,name:"通化"},{id:220600,name:"白山"},{id:220700,name:"松原"},{id:220800,name:"白城"},{id:222400,name:"延边"}]}]},{into:"L",list:[{id:21e4,name:"辽宁",list:[{id:210100,name:"沈阳"},{id:210200,name:"大连"},{id:210300,name:"鞍山"},{id:210400,name:"抚顺"},{id:210500,name:"本溪"},{id:210600,name:"丹东"},{id:210700,name:"锦州"},{id:210800,name:"营口"},{id:210900,name:"阜新"},{id:211e3,name:"辽阳"},{id:211100,name:"盘锦"},{id:211200,name:"铁岭"},{id:211300,name:"朝阳"},{id:211400,name:"葫芦岛"}]}]},{into:"N",list:[{id:64e4,name:"宁夏",list:[{id:640100,name:"银川"},{id:640200,name:"石嘴山"},{id:640300,name:"吴忠"},{id:640400,name:"固原"}]},{id:15e4,name:"内蒙古",list:[{id:150100,name:"呼和浩特"},{id:150200,name:"包头"},{id:150300,name:"乌海"},{id:150400,name:"赤峰"},{id:150500,name:"通辽"},{id:150600,name:"鄂尔多斯"},{id:150700,name:"呼伦贝尔"},{id:150800,name:"巴彦淖尔"},{id:150900,name:"乌兰察布"},{id:152200,name:"兴安盟"},{id:152500,name:"锡林郭勒盟"}]}]},{into:"Q",list:[{id:63e4,name:"青海",list:[{id:630100,name:"西宁"},{id:632800,name:"海西"}]}]},{into:"S",list:[{id:61e4,name:"陕西",list:[{id:610100,name:"西安"},{id:610200,name:"铜川"},{id:610300,name:"宝鸡"},{id:610400,name:"咸阳"},{id:610500,name:"渭南"},{id:610600,name:"延安"},{id:610700,name:"汉中"},{id:610800,name:"榆林"},{id:610900,name:"安康"},{id:611e3,name:"商洛"}]},{id:51e4,name:"四川",list:[{id:510100,name:"成都"},{id:510300,name:"自贡"},{id:510400,name:"攀枝花"},{id:510500,name:"泸州"},{id:510600,name:"德阳"},{id:510700,name:"绵阳"},{id:510800,name:"广元"},{id:510900,name:"遂宁"},{id:511e3,name:"内江"},{id:511100,name:"乐山"},{id:511300,name:"南充"},{id:511400,name:"眉山"},{id:511500,name:"宜宾"},{id:511600,name:"广安"},{id:511700,name:"达州"},{id:511800,name:"雅安"},{id:511900,name:"巴中"},{id:512e3,name:"资阳"},{id:513400,name:"凉山"}]},{id:31e4,name:"上海",list:[{id:310100,name:"上海"}]},{id:14e4,name:"山西",list:[{id:140100,name:"太原"},{id:140200,name:"大同"},{id:140300,name:"阳泉"},{id:140400,name:"长治"},{id:140500,name:"晋城"},{id:140600,name:"朔州"},{id:140700,name:"晋中"},{id:140800,name:"运城"},{id:140900,name:"忻州"},{id:141e3,name:"临汾"},{id:141100,name:"吕梁"}]},{id:37e4,name:"山东",list:[{id:370100,name:"济南"},{id:370200,name:"青岛"},{id:370300,name:"淄博"},{id:370400,name:"枣庄"},{id:370500,name:"东营"},{id:370600,name:"烟台"},{id:370700,name:"潍坊"},{id:370800,name:"济宁"},{id:370900,name:"泰安"},{id:371e3,name:"威海"},{id:371100,name:"日照"},{id:371200,name:"莱芜"},{id:371300,name:"临沂"},{id:371400,name:"德州"},{id:371500,name:"聊城"},{id:371600,name:"滨州"},{id:371700,name:"菏泽"}]}]},{into:"T",list:[{id:12e4,name:"天津",list:[{id:120100,name:"天津"}]}]},{into:"X",list:[{id:65e4,name:"新疆",list:[{id:650100,name:"乌鲁木齐"},{id:650200,name:"克拉玛依"},{id:652300,name:"昌吉"},{id:652800,name:"巴音郭楞"},{id:652900,name:"阿克苏"},{id:653100,name:"喀什"},{id:653200,name:"和田"},{id:654e3,name:"伊犁"},{id:654300,name:"阿勒泰"}]},{id:54e4,name:"西藏",list:[{id:540100,name:"拉萨"}]}]},{into:"Y",list:[{id:53e4,name:"云南",list:[{id:530100,name:"昆明"},{id:530300,name:"曲靖"},{id:530400,name:"玉溪"},{id:530500,name:"保山"},{id:530600,name:"昭通"},{id:530700,name:"丽江"},{id:530800,name:"普洱"},{id:530900,name:"临沧"},{id:532300,name:"楚雄"},{id:532500,name:"红河"},{id:532600,name:"文山"},{id:532800,name:"西双版纳"},{id:532900,name:"大理"},{id:533100,name:"德宏"},{id:533300,name:"怒江"}]}]},{into:"Z",list:[{id:33e4,name:"浙江",list:[{id:330100,name:"杭州"},{id:330200,name:"宁波"},{id:330300,name:"温州"},{id:330400,name:"嘉兴"},{id:330500,name:"湖州"},{id:330600,name:"绍兴"},{id:330700,name:"金华"},{id:330800,name:"衢州"},{id:330900,name:"舟山"},{id:331e3,name:"台州"},{id:331100,name:"丽水"}]}]}],n=(exports.letterData=e.map((function(i){return i.into})),{get data(){return i||(i={},e.forEach((function(e){e.list.forEach((function(e){i[e.id]=e.name,e.list.forEach((function(e){i[e.id]=e.name}))}))})),i)}});exports.cityDataDIC=n.data;
},{isPage:false,isComponent:false,currentFile:'publicPackage/cityData.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("publicPackage/pages/guide-contact-list/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=[{key:"cheyou",value:"车友群",type:1,show:!0,pvName:"",pvEvent:"",clickEvent:""},{key:"fuli",value:"福利群",type:2,show:!0},{key:"gaizhuang",value:"改装群",show:!1},{key:"qita",value:"其他分类",show:!1}].filter((function(e){return e.show}));module.exports={switchTab:e,getTabItemByKey:function(t){var u=e.map((function(e){return e.key})).indexOf(t);return-1==u?e[0]:e[u]}};
},{isPage:false,isComponent:false,currentFile:'publicPackage/pages/guide-contact-list/data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("publicPackage/pages/guide-contact/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(r){if("chexian"===r)return t;if("feichexian"===r)return e;if("jiayou"===r)return o;if("zhuli"===r)return a};var t={textItems:["👇👇长按识别下方二维码👇👇","添加您的车险专属顾问","享1对1金牌服务","获取车险省钱技巧"],codeUrl:"http://www3.autoimg.cn/lightapp/g4/M0B/68/C4/autohomecar__ChsFVmEjEJSADMCuAAC650FYNJA291.png"},e={textItems:["👇👇长按识别下方二维码👇👇","添加您的专属保险顾问","享1对1金牌服务","量身定制投保方案"],codeUrl:"http://www3.autoimg.cn/lightapp/g4/M07/68/10/autohomecar__ChwElmEjEJSAAuXRAAGwAXJsXSk417.jpg"},o={textItems:["👇👇识别下方二维码👇👇","添加福利官，即可立即领取","【超值优惠】","赶快来吧~"],codeUrl:"http://www3.autoimg.cn/lightapp/g4/M0A/1D/B7/autohomecar__ChwElmEosSOASAAzAABP1OpX6xM343.png"},a={textItems:["👇👇识别下方二维码👇👇","添加福利官，即可领取专属加油卡","畅享超多好礼，赶快来添加吧~"],codeUrl:"http://www3.autoimg.cn/lightapp/g6/M15/8F/4A/autohomecar__Chxkj2FC4_qAVwEfAAEPGJ3A-JM534.png"};
},{isPage:false,isComponent:false,currentFile:'publicPackage/pages/guide-contact/data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("publicPackage/pages/guide-group-code/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(c){switch(c){case 1:return e;case 2:return t;case 3:return r;case 4:return n}};var e=function(e,t){return{textItems:["👇👇 保存图片 👇👇","微信扫一扫，即可加入","【".concat(e,"】")],codeUrl:t}},t=function(e,t){return{textItems:["👇👇 长按识别下方二维码 👇👇","添加小助手微信号，邀您进群"],codeUrl:t}},r=function(e){return{textItems:["保存下方二维码至相册","微信内扫一扫，即可进群"],codeUrl:e}},n=function(e){return{textItems:["👇👇 长按识别下方二维码 👇👇","添加小助手微信号"],codeUrl:e}};
},{isPage:false,isComponent:false,currentFile:'publicPackage/pages/guide-group-code/data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("publicPackage/utils/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getVrUrlBySeriesId=exports.getVrSeriesListByBrandId=exports.getVrBrandList=exports.getSpecListBySeriesId=exports.getSeriesListByBrandId=exports.getBrandList=void 0;var e=require("../../@babel/runtime/helpers/slicedToArray"),r=function(e,r){if(!r&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var i=t(r);if(i&&i.has(e))return i.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var o=a?Object.getOwnPropertyDescriptor(e,s):null;o&&(o.get||o.set)?Object.defineProperty(n,s,o):n[s]=e[s]}n.default=e,i&&i.set(e,n);return n}(require("./reqMethod.js"));function t(e){if("function"!=typeof WeakMap)return null;var r=new WeakMap,i=new WeakMap;return(t=function(e){return e?i:r})(e)}function i(){var t=Array.from(arguments),i=e(t,4),n=i[0],a=i[1],s=i[2],o=void 0===s?{}:s,p=i[3],c=void 0===p?{}:p,u={};"POST"!==n&&"post"!==n||(u["Content-Type"]="application/x-www-form-urlencoded; charset=UTF-8");var d=Object.assign({baseUrl:"https://openapi.autohome.com.cn/autohome",appkey:"lightapp@Sign20201124",_appid:"car",url:a,method:n,params:o,header:u},c);return(0,r.reqWithToken)(d)}exports.getBrandList=function(e){return i("GET","/uc-news-quickappservice/msapi/car/BrandListNew",e)},exports.getSeriesListByBrandId=function(e){return i("GET","/uc-news-quickappservice/msapi/car/getSeriesInfoByBrandAndStateNew",e)},exports.getSpecListBySeriesId=function(t){return function(){var t=Array.from(arguments),i=e(t,4),n=i[0],a=i[1],s=i[2],o=void 0===s?{}:s,p=i[3],c=void 0===p?{}:p,u={};"POST"===n.toLocaleUpperCase()&&(u["Content-Type"]="application/x-www-form-urlencoded; charset=UTF-8");var d=Object.assign({baseUrl:"https://wxcar.api.autohome.com.cn",appkey:"@h784jsd98^77HJKJ&",_appid:"wxapp",url:a,method:n,params:o,header:u},c);return(0,r.default)(d)}("GET","/api/series/specdetailbyseriesid",t)},exports.getVrBrandList=function(e){return i("GET","/uc-news-quickappservice/msapi/car/vrBrandListNew",e)},exports.getVrSeriesListByBrandId=function(e){return i("GET","/uc-news-quickappservice/msapi/car/getVrSeriesListByBrandId",e)},exports.getVrUrlBySeriesId=function(e){return i("GET","/uc-news-quickappservice/msapi/contentplatform/getcarvrinfobyseriesid",e)};
},{isPage:false,isComponent:false,currentFile:'publicPackage/utils/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("publicPackage/utils/reqMethod.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.sourceRequest=exports.reqWithToken=exports.default=void 0;var e,t=(e=require("../../utils/md5.js"))&&e.__esModule?e:{default:e};var a={stateDetection:!0,showPrompt:!0},r=function(e,a){var r=[];for(var n in e)r.push(n);return t.default.make("".concat(a).concat(r.sort().map((function(t){return t+e[t]})).join("")).concat(a))},n=function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:60,a=parseInt((new Date).getTime()/1e3,10);return getApp().globalData.isDev?a:e?a-a%t:a},o=function(e){return new Promise((function(t,a){e.addVersion&&(e.params||(e.params={}));var r=getApp().ReqRecord.setReqStart(e);wx.request({url:e.url,data:e.params,method:e.method,header:e.header,success:function(e){try{if(200!==e.statusCode)return wx.showToast({title:"网络错误",icon:"none",duration:2e3}),void a(e);var r="string"==typeof e.data?JSON.parse(e.data):e.data;return void t(r)}catch(t){a(e)}},fail:function(e){wx.showToast({title:"请求失败",icon:"none",duration:2e3}),a(e)},complete:function(e){getApp().ReqRecord.setReqEnd(r,e)}})}))};exports.reqWithToken=function(e){var t=e.params,i=void 0===t?{}:t,s=e.baseUrl,p=e.url,u=e.appkey;i._appid=i._appid||e._appid;var c=/^http/.test(p)?p:s+p;return e.url="".concat(c+(-1!=c.indexOf("?")?"&":"?")),function(e){return e.indexOf("https://openapi.autohome.com.cn/autohome")>=0?e.indexOf("/uc-news-quickappservice/msapi/")>=0||e.indexOf("/openapi2/cloud/bdp/")>=0:e.indexOf("http://")>=0}(e.url)&&(i._timestamp=i._timestamp||n(e.cache,e.expireTime),i._sign=r(i,u)),o(Object.assign({},a,e))},exports.sourceRequest=o,exports.default=function(e){var t=e.params,i=void 0===t?{}:t,s=e.baseUrl,p=e.url,u=e.appkey;return i._appid=i._appid||e._appid||"m",i._timestamp=i._timestamp||n(e.cache,e.expireTime),i._sign=r(i,u),e.url=/^http/.test(p)?p:s+p,o(Object.assign({},a,e))};
},{isPage:false,isComponent:false,currentFile:'publicPackage/utils/reqMethod.js'});$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'sweetLoading']],[[6],[[7],[3,'list']],[3,'length']]])
Z([3,'resource resource-default'])
Z([3,'bannerBox'])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
Z([[7],[3,'autoPlay']])
Z([3,'swiperChange'])
Z([3,'swiper'])
Z([3,'3000'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'swiper__item'])
Z([[7],[3,'clientType']])
Z([[7],[3,'placeId']])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
Z(z[11])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./publicPackage/pages/guide-contact-list/components/feed-swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var cF=_mz(z,'swiper',['circular',-1,'autoplay',4,'bindchange',1,'class',2,'interval',3],[],e,s,gg)
var hG=_v()
_(cF,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_n('swiper-item')
_rz(z,tM,'class',10,oJ,cI,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,11,oJ,cI,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,12,oJ,cI,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(lK,tM)
return lK
}
hG.wxXCkey=2
_2z(z,8,oH,e,s,gg,hG,'item','index','index')
_(oD,cF)
}
var fE=_v()
_(xC,fE)
if(_oz(z,13,e,s,gg)){fE.wxVkey=1
var oP=_v()
_(fE,oP)
if(_oz(z,14,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(fE,xQ)
if(_oz(z,15,e,s,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/guide-contact-list/components/feed-swiper/index.wxml'] = [$gwx1_XC_0, './publicPackage/pages/guide-contact-list/components/feed-swiper/index.wxml'];else __wxAppCode__['publicPackage/pages/guide-contact-list/components/feed-swiper/index.wxml'] = $gwx1_XC_0( './publicPackage/pages/guide-contact-list/components/feed-swiper/index.wxml' );
	;__wxRoute = "publicPackage/pages/guide-contact-list/components/feed-swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/guide-contact-list/components/feed-swiper/index.js";define("publicPackage/pages/guide-contact-list/components/feed-swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../../../service/location.js")),n=o(require("../../../../../utils/debounce.js")),a=o(require("../../../../../utils/util.js")),i=require("../../../../../service/handleAdData.js");function o(e){return e&&e.__esModule?e:{default:e}}Component({properties:{clientType:{type:Number,value:0},takeCount:{type:Number,value:3},cityId:{type:Number,value:0}},data:{currentCityId:0,sweetLoading:!0,list:[],current:0,bannerShow:!1,autoPlay:!1},lifetimes:{attached:function(e){var t=this;r.default.getArea().then((function(e){t.getSweetByClientType(e.cityid)}))},detached:function(){this.__renderAutoPlay&&clearTimeout(this.__renderAutoPlay),this.__observeById&&this.__observeById.disconnect()}},pageLifetimes:{show:function(e){this.__pageHide&&this.setData({autoPlay:!0})},hide:function(e){this.data.autoPlay&&(this.__pageHide=!0,this.setData({autoPlay:!1}))}},methods:{swiperChange:function(e){var t=e.detail.current,r=this.data.list[t];this.setData({current:t}),getApp().AH_STAT.Event.stat("evt","show",r.ShowPoint,r.SweetName)},clickItem:(0,n.default)((function(e){var t=e.currentTarget.dataset.item;a.default.sweetJumpToNext(t),t.reportPoint&&getApp().AH_STAT.Event.stat("evt","click",t.reportPoint,t.SweetName)}),300),getSweetByClientType:function(r){var n=this;return t(e().mark((function t(){var a,o,s,u,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data,o=a.cityId,s=a.clientType,u={cityid:o||r,clientType:s},e.next=4,(0,i.getPlainSweetByManager)(u);case 4:c=e.sent,console.log(c),n.triggerEvent(c.length?"load":"error"),n.setData({list:c,current:0,sweetLoading:!1},(function(){setTimeout((function(){n.observerBannerShow()}),600)}));case 8:case"end":return e.stop()}}),t)})))()},observerBannerShow:function(){var e=this;this.data.list.length&&(this.__observeById=this.createIntersectionObserver({thresholds:[0]}),this.__observeById.relativeToViewport({top:-64,bottom:-64}).observe("#bannerBox",(function(t){e.data.bannerShow=!e.data.bannerShow,e.renderBannerAuto()})))},renderBannerAuto:function(){var e=this;this.__renderAutoPlay&&clearTimeout(this.__renderAutoPlay),this.__renderAutoPlay=setTimeout((function(){e.data.bannerShow&&e.swiperChange({detail:{current:e.data.current}}),e.setData({autoPlay:e.data.bannerShow})}),500)}}});
},{isPage:false,isComponent:true,currentFile:'publicPackage/pages/guide-contact-list/components/feed-swiper/index.js'});require("publicPackage/pages/guide-contact-list/components/feed-swiper/index.js");$gwx1_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_1 || [];
function gz$gwx1_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card'])
Z([[6],[[7],[3,'itemData']],[3,'isDel']])
Z([3,'card__info__label'])
Z([[6],[[7],[3,'itemData']],[3,'cityName']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'current']],[1,'fuli']],[[6],[[7],[3,'itemData']],[3,'seriesName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_1=true;
var x=['./publicPackage/pages/guide-contact-list/components/group-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_1_1()
var fS=_n('view')
_rz(z,fS,'class',0,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,1,e,s,gg)){cT.wxVkey=1
}
var hU=_n('view')
_rz(z,hU,'class',2,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,3,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,4,e,s,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(fS,hU)
cT.wxXCkey=1
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/guide-contact-list/components/group-card/index.wxml'] = [$gwx1_XC_1, './publicPackage/pages/guide-contact-list/components/group-card/index.wxml'];else __wxAppCode__['publicPackage/pages/guide-contact-list/components/group-card/index.wxml'] = $gwx1_XC_1( './publicPackage/pages/guide-contact-list/components/group-card/index.wxml' );
	;__wxRoute = "publicPackage/pages/guide-contact-list/components/group-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/guide-contact-list/components/group-card/index.js";define("publicPackage/pages/guide-contact-list/components/group-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{itemData:Object,current:String},data:{},methods:{clickBut:function(e){var t=e.currentTarget.dataset.item,i=t.groupQrCode,r=t.groupQrCode3,c=t.groupName,o=t.seriesId,a=t.cityId,d=t.id;r&&(i=r);var n={groupName:c,groupQrCode:i};try{getApp().AH_STAT.Event.stat("evt","click","auto_mini_enterprise_chat_enter_click",{typeid:7,seresid:o,objectid:d,cityid:a})}catch(e){console.log(e)}JSON.stringify(n);wx.navigateTo({url:"/publicPackage/pages/guide-group-code/index?seriesid=".concat(o,"&cityid=").concat(a,"&send=list")})}}});
},{isPage:false,isComponent:true,currentFile:'publicPackage/pages/guide-contact-list/components/group-card/index.js'});require("publicPackage/pages/guide-contact-list/components/group-card/index.js");$gwx1_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_2 || [];
function gz$gwx1_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([1,true])
Z([[6],[[7],[3,'navBar']],[3,'background']])
Z(z[3])
Z([3,'black'])
Z([3,'车友群'])
Z([3,'parent'])
Z([1,11])
Z([3,'main'])
Z([[7],[3,'current']])
Z([3,'seriesTabChange'])
Z([3,'#111E36'])
Z([3,'transparent'])
Z([[7],[3,'switchTab']])
Z([1,false])
Z([3,'list'])
Z([[7],[3,'groupList']])
Z([3,'index'])
Z(z[11])
Z([[7],[3,'item']])
Z([[2,'!'],[[7],[3,'pageNoData']]])
Z([[7],[3,'pageEnd']])
Z([[7],[3,'pageNoData']])
Z([3,'暂无车友群'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_2=true;
var x=['./publicPackage/pages/guide-contact-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_2_1()
var lY=_mz(z,'pageLoading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,lY)
var aZ=_mz(z,'app-navigation',['back',3,'background',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,aZ)
var t1=_n('view')
_rz(z,t1,'class',8,e,s,gg)
var e2=_n('feed-swiper')
_rz(z,e2,'clientType',9,e,s,gg)
_(t1,e2)
var b3=_n('view')
_rz(z,b3,'class',10,e,s,gg)
var x5=_mz(z,'app-tab-list',['slide',-1,'activeTab',11,'bind:switch',1,'tabActiveTextColor',2,'tabBackgroundColor',3,'tabs',4,'underline',5],[],e,s,gg)
_(b3,x5)
var o6=_n('view')
_rz(z,o6,'class',17,e,s,gg)
var c8=_v()
_(o6,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_mz(z,'group-card',['current',20,'itemData',1],[],cAB,o0,gg)
_(oBB,aDB)
return oBB
}
c8.wxXCkey=4
_2z(z,18,h9,e,s,gg,c8,'item','index','index')
var f7=_v()
_(o6,f7)
if(_oz(z,22,e,s,gg)){f7.wxVkey=1
var tEB=_n('app-load-more')
_rz(z,tEB,'loadEnd',23,e,s,gg)
_(f7,tEB)
}
f7.wxXCkey=1
f7.wxXCkey=3
_(b3,o6)
var o4=_v()
_(b3,o4)
if(_oz(z,24,e,s,gg)){o4.wxVkey=1
var eFB=_n('app-nodata')
_rz(z,eFB,'text',25,e,s,gg)
_(o4,eFB)
}
o4.wxXCkey=1
o4.wxXCkey=3
_(t1,b3)
_(r,t1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/guide-contact-list/index.wxml'] = [$gwx1_XC_2, './publicPackage/pages/guide-contact-list/index.wxml'];else __wxAppCode__['publicPackage/pages/guide-contact-list/index.wxml'] = $gwx1_XC_2( './publicPackage/pages/guide-contact-list/index.wxml' );
	;__wxRoute = "publicPackage/pages/guide-contact-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/guide-contact-list/index.js";define("publicPackage/pages/guide-contact-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=(e=require("../../../requests/request"))&&e.__esModule?e:{default:e},i=require("./data");var o,u=getApp().globalData.navigationBarHeight;Page({data:{navigationBarHeight:u,navBar:{background:"transparent"},switchTab:i.switchTab,current:"cheyou",groupList:[],pageNoData:!1,pageEnd:!1,pageIndex:1,pageSize:15},onLoad:(o=n(a().mark((function e(t){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return getApp().AH_STAT.Event.stat("evt","pv","auto_mini_guide_cyq_contacts_pv",t),e.next=3,this.getGrouplistbytype();case 3:case"end":return e.stop()}}),e,this)}))),function(e){return o.apply(this,arguments)}),onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){var e=this.data,t=e.pageEnd,a=e.pageIndex;t||(this.data.pageIndex=a+1,this.getGrouplistbytype(1))},onShareAppMessage:function(){return{title:"车友群",imageUrl:"",path:"/publicPackage/pages/guide-contact-list/index"}},onShareTimeline:function(){return{title:"车友群",imageUrl:"",query:""}},onPageScroll:function(e){var t=e.scrollTop;t>20&&this.setData({"navBar.background":"#FFFFFF"}),t<=20&&this.setData({"navBar.background":"transparent"})},seriesTabChange:function(e){var t=this,a=e.detail.current;a!=this.data.current&&this.setData({current:a,pageNoData:!1},(function(){t.data.pageIndex=1,t.getGrouplistbytype()}))},getGrouplistbytype:function(){var e=arguments,o=this;return n(a().mark((function n(){var u,s,c,p,g,l,d,h,b,f;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return e.length>0&&void 0!==e[0]?e[0]:0,u=o.data,s=u.current,c=u.groupList,p=u.pageIndex,g=u.pageSize,a.prev=2,l={page:p,size:g,type:(0,i.getTabItemByKey)(s).type},a.next=6,r.default.getGrouplistbytype({data:l});case 6:if(0==(d=a.sent).returncode){a.next=9;break}throw d;case 9:h=d.result,b=h.list,h.count,f=1==p?b:[].concat(t(c),t(b)),o.setData({groupList:f,pageEnd:b.length<g,pageNoData:0==f.length}),a.next=18;break;case 14:a.prev=14,a.t0=a.catch(2),console.log(a.t0),o.setData({pageNoData:!0});case 18:case"end":return a.stop()}}),n,null,[[2,14]])})))()}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/guide-contact-list/index.js'});require("publicPackage/pages/guide-contact-list/index.js");$gwx1_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_3 || [];
function gz$gwx1_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'textItems']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_3=true;
var x=['./publicPackage/pages/guide-contact/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_3_1()
var oHB=_v()
_(r,oHB)
if(_oz(z,0,e,s,gg)){oHB.wxVkey=1
}
oHB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/guide-contact/index.wxml'] = [$gwx1_XC_3, './publicPackage/pages/guide-contact/index.wxml'];else __wxAppCode__['publicPackage/pages/guide-contact/index.wxml'] = $gwx1_XC_3( './publicPackage/pages/guide-contact/index.wxml' );
	;__wxRoute = "publicPackage/pages/guide-contact/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/guide-contact/index.js";define("publicPackage/pages/guide-contact/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("./data.js"))&&e.__esModule?e:{default:e};Page({data:{textItems:[],codeUrl:""},onLoad:function(e){var a;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_guide_add_contact_pv",e),e.opentype&&(a=(0,t.default)(e.opentype)),this.setData(a)},previewClick:function(){wx.previewImage({urls:[this.data.codeUrl],current:this.data.codeUrl,showmenu:!0})}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/guide-contact/index.js'});require("publicPackage/pages/guide-contact/index.js");$gwx1_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_4 || [];
function gz$gwx1_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_4=true;
var x=['./publicPackage/pages/guide-group-code/components/content-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/guide-group-code/components/content-list/index.wxml'] = [$gwx1_XC_4, './publicPackage/pages/guide-group-code/components/content-list/index.wxml'];else __wxAppCode__['publicPackage/pages/guide-group-code/components/content-list/index.wxml'] = $gwx1_XC_4( './publicPackage/pages/guide-group-code/components/content-list/index.wxml' );
	;__wxRoute = "publicPackage/pages/guide-group-code/components/content-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/guide-group-code/components/content-list/index.js";define("publicPackage/pages/guide-group-code/components/content-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{content:{type:Object,value:{}}},data:{},methods:{previewClick:function(){var e=this.data.content.codeUrl;wx.previewImage({urls:[e],current:e,showmenu:!0})}}});
},{isPage:false,isComponent:true,currentFile:'publicPackage/pages/guide-group-code/components/content-list/index.js'});require("publicPackage/pages/guide-group-code/components/content-list/index.js");$gwx1_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_5 || [];
function gz$gwx1_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'content']],[3,'textItems']],[3,'length']])
Z([3,'guide-box'])
Z([[2,'==='],[[7],[3,'groupType']],[1,2]])
Z([[7],[3,'content']])
Z([[7],[3,'content_2']])
Z([[6],[[7],[3,'content_2']],[3,'codeUrl']])
Z(z[4])
Z([[2,'=='],[[7],[3,'groupType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_5=true;
var x=['./publicPackage/pages/guide-group-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_5_1()
var fKB=_v()
_(r,fKB)
if(_oz(z,0,e,s,gg)){fKB.wxVkey=1
var cLB=_n('view')
_rz(z,cLB,'class',1,e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,2,e,s,gg)){hMB.wxVkey=1
}
var cOB=_n('content-list')
_rz(z,cOB,'content',3,e,s,gg)
_(cLB,cOB)
var oNB=_v()
_(cLB,oNB)
if(_oz(z,4,e,s,gg)){oNB.wxVkey=1
var oPB=_v()
_(oNB,oPB)
if(_oz(z,5,e,s,gg)){oPB.wxVkey=1
var lQB=_n('content-list')
_rz(z,lQB,'content',6,e,s,gg)
_(oPB,lQB)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
}
else if(_oz(z,7,e,s,gg)){oNB.wxVkey=2
}
hMB.wxXCkey=1
oNB.wxXCkey=1
oNB.wxXCkey=3
_(fKB,cLB)
}
fKB.wxXCkey=1
fKB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/guide-group-code/index.wxml'] = [$gwx1_XC_5, './publicPackage/pages/guide-group-code/index.wxml'];else __wxAppCode__['publicPackage/pages/guide-group-code/index.wxml'] = $gwx1_XC_5( './publicPackage/pages/guide-group-code/index.wxml' );
	;__wxRoute = "publicPackage/pages/guide-group-code/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/guide-group-code/index.js";define("publicPackage/pages/guide-group-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=o(require("./data.js")),a=o(require("../../../requests/request"));function o(e){return e&&e.__esModule?e:{default:e}}Page({data:{from:null,groupType:1,content:{},content_2:null,pageEmpty:!1,primingQrCode:"https://z.autoimg.cn/miniprogram_service/wxapp/group/priming-group.png"},onLoad:function(e){var t=e.seriesid,n=e.cityid,a=e.send;console.log("options",e),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_guide_add_contact_pv",e),this.data.cityid=n||0,this.data.seriesid=t||0,this.data.from=a,this.getQrCodeBySeriesId()},getQrCodeBySeriesId:function(){var o=this;return t(e().mark((function t(){var r,i,s,u,c,l,d,g,p,f,h,m,v;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=o.data,i=r.cityid,s=r.seriesid,u=r.from,e.prev=1,c={seriesid:s,cityid:i},e.next=5,a.default.getGroupenter({data:c});case 5:if(l=e.sent,console.log(l),0===l.returncode&&l.result&&l.result.list.length){e.next=9;break}throw l;case 9:d=l.result.list[0],g=d.groupName,p=d.groupQrCode,f=d.groupQrCode3,h={},m=null,v=1,"list"===u?h=(0,n.default)(v)(g,f):f&&(v=2,h=(0,n.default)(2)(g,p),m=(0,n.default)(3)(f)),o.setData({groupType:v,content:h,content_2:m}),e.next=22;break;case 17:e.prev=17,e.t0=e.catch(1),console.log(e.t0),o.setData({groupType:3,content:(0,n.default)(4)(o.data.primingQrCode)}),wx.setNavigationBarTitle({title:"添加小助手"});case 22:case"end":return e.stop()}}),t,null,[[1,17]])})))()},clickMore:function(e){var t=getCurrentPages(),n=t[t.length-2];n&&"publicPackage/pages/guide-contact-list/index"==n.route?wx.navigateBack({delta:1}):wx.navigateTo({url:"/publicPackage/pages/guide-contact-list/index"})},clickSaveImg:function(n){return t(e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=n.currentTarget.dataset.code,wx.downloadFile({url:a,success:function(e){var t=e.tempFilePath;wx.saveImageToPhotosAlbum({filePath:t,success:function(){wx.showToast({icon:"none",title:"保存成功，点击相册查看"})},fail:function(e){"saveImageToPhotosAlbum:fail:auth denied"!==e.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==e.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",success:function(e){e.cancel||wx.openSetting({success:function(e){e.authSetting["scope.writePhotosAlbum"]?wx.showToast({icon:"none",title:"授权成功，再次点击保存添加图片到相册"}):console.log("获取权限失败")},fail:function(e){console.log(e)}})}})}})},fail:function(e){console.log(e)}});case 2:case"end":return e.stop()}}),t)})))()}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/guide-group-code/index.js'});require("publicPackage/pages/guide-group-code/index.js");$gwx1_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_6 || [];
function gz$gwx1_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'networkAwait']]],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_6=true;
var x=['./publicPackage/pages/select-car-model/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_6_1()
var tSB=_v()
_(r,tSB)
if(_oz(z,0,e,s,gg)){tSB.wxVkey=1
var eTB=_n('no-data')
_rz(z,eTB,'text',1,e,s,gg)
_(tSB,eTB)
}
tSB.wxXCkey=1
tSB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/select-car-model/index.wxml'] = [$gwx1_XC_6, './publicPackage/pages/select-car-model/index.wxml'];else __wxAppCode__['publicPackage/pages/select-car-model/index.wxml'] = $gwx1_XC_6( './publicPackage/pages/select-car-model/index.wxml' );
	;__wxRoute = "publicPackage/pages/select-car-model/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/select-car-model/index.js";define("publicPackage/pages/select-car-model/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=s(require("../../../requests/request.js")),n=s(require("../../../utils/debounce.js"));function s(e){return e&&e.__esModule?e:{default:e}}var i=getApp().AH_STAT,c=0;Page({data:{isIphoneX:!0,networkAwait:!0,networkFailed:!1,options:"",brandid:"",seriesid:"",list:[],text:"暂无车型",pagetype:"",needAllOption:"",styleName:"",extentName:"",selectYearIndex:0},onLoad:function(e){var t=this;i.Page.init({seriesid:e.seriesid,seriesname:e.seriesname});var a=e.brandid,r=e.brandname,n=e.seriesid,s=e.seriesname,c=e.specid,o=e.extentName,d=e.styleName,l=e.needAllOption,u=e.pagetype,p="暂无车型";"eva"===u&&(p="此车其他车型暂无估值"),this.setData({brandid:a,pagetype:u,brandname:r||"",seriesid:n,seriesname:s||"",current:c?parseInt(c):0,extentName:o,styleName:d,needAllOption:l,text:p},(function(){t.getBaseData()}))},onReady:function(){},onReload:function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){e.getBaseData()}))},allTap:(0,n.default)((function(){this.tapSelectSpec({currentTarget:{dataset:{item:{id:0,name:"全部车型",price:""}}}})}),300),tapSelectSpec:(0,n.default)((function(e){var t=this.data,r=t.brandid,n=t.brandname,s=t.seriesid,c=t.seriesname,o=t.pagetype,d=e.currentTarget.dataset.item,l={brandid:r,brandname:n,seriesid:s,seriesname:c,specid:d.id,specname:d.specsname,specprice:d.factoryprice};i.Event.stat("evt","click","gzt_select_spec_click",l);var u=1;r&&(u=3);var p=getCurrentPages();p[p.length-u-1].setData({selectedSpec:a(a({},l),{},{pagetype:o})}),wx.navigateBack({delta:u})}),300),getBaseData:function(){var a=this;return t(e().mark((function t(){var n,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.data.seriesid,e.prev=1,e.next=4,r.default.getSpec({data:{sid:n}});case 4:0==(s=e.sent).returncode&&s.result?a.setData({list:s.result,networkAwait:!1}):a.setData({networkAwait:!1,networkFailed:!0}),e.next=13;break;case 8:e.prev=8,e.t0=e.catch(1),console.log("选择车型："),console.error(e.t0),a.setData({networkAwait:!1,networkFailed:!0});case 13:case"end":return e.stop()}}),t,null,[[1,8]])})))()},onPageScroll:function(e){c=e.scrollTop},typeClick:function(e){var t=e.currentTarget.dataset.index,a=wx.createSelectorQuery();a.select("#year".concat(t)).boundingClientRect(),a.exec((function(e){wx.pageScrollTo({scrollTop:parseInt(c+e[0].top-60),duration:300})})),this.setData({selectYearIndex:t})}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/select-car-model/index.js'});require("publicPackage/pages/select-car-model/index.js");$gwx1_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_7 || [];
function gz$gwx1_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_7=true;
var x=['./publicPackage/pages/select-car-serie/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/select-car-serie/index.wxml'] = [$gwx1_XC_7, './publicPackage/pages/select-car-serie/index.wxml'];else __wxAppCode__['publicPackage/pages/select-car-serie/index.wxml'] = $gwx1_XC_7( './publicPackage/pages/select-car-serie/index.wxml' );
	;__wxRoute = "publicPackage/pages/select-car-serie/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/select-car-serie/index.js";define("publicPackage/pages/select-car-serie/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=s(require("../../../requests/request.js")),n=s(require("../../../utils/debounce.js")),r=require("../../../utils/ImageCommon.js");function s(e){return e&&e.__esModule?e:{default:e}}var i=getApp().AH_STAT,c=0;Page({data:{isIphoneX:!0,options:"",brandid:"",brandname:"",list:"",hackPage:"",extentName:"",pagetype:"",selectFactoryIndex:0},onLoad:function(e){var t=this;i.Page.init({brandid:e.brandid,brandname:e.brandname,pagetype:e.pagetype});var a=e.brandid,n=e.brandname,r=e.hackPage,s=e.pagetype,c=e.extentName;this.setData({brandid:a,brandname:n,hackPage:r,extentName:c,pagetype:s},(function(){t.getBaseData(t)}))},tapSelectSeries:(0,n.default)((function(e){var t=this.data,a=t.brandid,n=t.brandname,r=t.extentName,s=t.pagetype,c=e.currentTarget.dataset.item,o={brandid:a,brandname:n,seriesid:c.seriesid,seriesname:c.seriesname};i.Event.stat("evt","click","gzt_select_series_click",o);var d="/publicPackage/pages/select-car-model/index?";a&&(d="".concat(d,"brandid=").concat(a,"&brandname=").concat(n,"&")),wx.navigateTo({url:"".concat(d,"seriesid=").concat(c.seriesid,"&seriesname=").concat(c.seriesname,"&extentName=").concat(r,"&pagetype=").concat(s)})}),300),onPageScroll:function(e){c=e.scrollTop},getBaseData:function(){var n=this;return t(e().mark((function t(){var s,i,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=n.data.brandid,e.prev=1,e.next=4,a.default.getSeries({data:{brandid:s}});case 4:i=e.sent,console.log(i,"----车系"),0==i.returncode&&i.result&&i.result.length>0&&(c=i.result[0].list.filter((function(e){return e.list&&e.list.length>0})).map((function(e){return e.list=e.list.map((function(e){return e.serieslogo=r.ImageCommon.ConvartImage(e.serieslogo,"150x114_0_"),e})),e})),n.setData({list:c,networkAwait:!1})),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(1),console.error(e.t0);case 12:case"end":return e.stop()}}),t,null,[[1,9]])})))()},typeClick:function(e){var t=e.currentTarget.dataset.index,a=wx.createSelectorQuery();a.select("#factory".concat(t)).boundingClientRect(),a.exec((function(e){wx.pageScrollTo({scrollTop:parseInt(c+e[0].top-60),duration:300})})),this.setData({selectFactoryIndex:t})}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/select-car-serie/index.js'});require("publicPackage/pages/select-car-serie/index.js");$gwx1_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_8 || [];
function gz$gwx1_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_8=true;
var x=['./publicPackage/pages/select-city/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/select-city/index.wxml'] = [$gwx1_XC_8, './publicPackage/pages/select-city/index.wxml'];else __wxAppCode__['publicPackage/pages/select-city/index.wxml'] = $gwx1_XC_8( './publicPackage/pages/select-city/index.wxml' );
	;__wxRoute = "publicPackage/pages/select-city/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/select-city/index.js";define("publicPackage/pages/select-city/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=(e=require("../../../requests/request.js"))&&e.__esModule?e:{default:e};var n=getApp().AH_STAT;Page({data:{city:{current:"北京",show:!1,list:[],data:[]}},onLoad:function(e){var t=e.provinceid,r=e.provincename;this.setData({provinceid:t,provincename:r}),n.Event.stat("evt","pv","auto_mini_tools_select_city_pv",e),this.getCity()},getCity:function(){var e=this;return r(t().mark((function r(){var n,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.default.getCity({data:{pid:e.data.provinceid}});case 3:n=t.sent,i=n.result||[],e.setData({"city.list":i}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.error(t.t0);case 11:case"end":return t.stop()}}),r,null,[[0,8]])})))()},selectCity:function(e){var t=e.currentTarget.dataset,r=t.id,a=t.name,n=t.provinceid,i=t.provincename;wx.navigateTo({url:"/publicPackage/pages/select-region/index?provinceid=".concat(n,"&cityid=").concat(r,"&provincename=").concat(i,"&cityname=").concat(a)})}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/select-city/index.js'});require("publicPackage/pages/select-city/index.js");$gwx1_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_9 || [];
function gz$gwx1_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleScroll'])
Z([3,'xuanche-channel-wrap'])
Z([[7],[3,'toView']])
Z([[2,'!=='],[[7],[3,'pagetype']],[1,'sellingcars']])
Z([[2,'&&'],[[7],[3,'specInfo']],[[2,'==='],[[7],[3,'pagetype']],[1,'sell']]])
Z([[2,'&&'],[[7],[3,'specInfo']],[[2,'==='],[[7],[3,'pagetype']],[1,'sellingcars']]])
Z([[7],[3,'brandItems']])
Z([3,'index'])
Z([3,'brandItemIndex'])
Z([3,'brandItem'])
Z([[6],[[7],[3,'item']],[3,'branditems']])
Z(z[7])
Z([3,'brand-itembox'])
Z([[6],[[7],[3,'brandItem']],[3,'name']])
Z([[6],[[7],[3,'topicList']],[[6],[[7],[3,'brandItem']],[3,'id']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_9=true;
var x=['./publicPackage/pages/select-oldcar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_9_1()
var oXB=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',0,'class',1,'scrollIntoView',1],[],e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,3,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,4,e,s,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(oXB,h1B)
if(_oz(z,5,e,s,gg)){h1B.wxVkey=1
}
var o2B=_v()
_(oXB,o2B)
var c3B=function(l5B,o4B,a6B,gg){
var e8B=_v()
_(a6B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_n('view')
_rz(z,cDC,'class',12,xAC,o0B,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,14,xAC,o0B,gg)){hEC.wxVkey=1
}
hEC.wxXCkey=1
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=2
_2z(z,10,b9B,l5B,o4B,gg,e8B,'brandItem','brandItemIndex','index')
return a6B
}
o2B.wxXCkey=2
_2z(z,6,c3B,e,s,gg,o2B,'item','index','index')
fYB.wxXCkey=1
cZB.wxXCkey=1
h1B.wxXCkey=1
_(r,oXB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/select-oldcar/index.wxml'] = [$gwx1_XC_9, './publicPackage/pages/select-oldcar/index.wxml'];else __wxAppCode__['publicPackage/pages/select-oldcar/index.wxml'] = $gwx1_XC_9( './publicPackage/pages/select-oldcar/index.wxml' );
	;__wxRoute = "publicPackage/pages/select-oldcar/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/select-oldcar/index.js";define("publicPackage/pages/select-oldcar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../../requests/request.js")),s=i(require("../../../utils/debounce.js")),n=i(require("../../../service/user.js"));function i(e){return e&&e.__esModule?e:{default:e}}var c=getApp().AH_STAT;function o(e){for(var t=["u","x","k","d","o","p","g","s","v","j"],a="",r=0;r<e.length;r++)a+=t[e[r]],(r+1)%2==0&&(a+="-");return a}Page({data:{hotBrandItems:[],specInfo:"",brandItems:[],letterItems:[],toView:"",tips:"",tipsTimer:null,showLetterBar:!1,hasFetchData:!1,extentName:"",hackPage:"",pagetype:""},onLoad:function(e){this.setData({hackPage:e.hackPage,extentName:e.extentName||"all",pagetype:e.pagetype||"sell"}),this.getData(),e.pagetype&&"sellingcars"===e.pagetype&&this.getUserCarsData()},getData:function(){var e=this;return a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Promise.all([e.getAllBrandList()]);case 3:t.next=9;break;case 5:t.prev=5,t.t0=t.catch(0),console.error(t.t0),e.setData({hasFetchData:!1});case 9:return t.prev=9,t.finish(9);case 11:case"end":return t.stop()}}),a,null,[[0,5,9,11]])})))()},handleLetterItemTap:function(e){console.log(e),this.setData({toView:e.target.dataset.into}),this.showTips(e.target.dataset.tips)},showTips:function(e){var t=this;clearTimeout(this.data.tipsTimer),this.setData({tips:e}),this.data.tipsTimer=setTimeout((function(){t.setData({tips:""})}),1e3)},tapSelectBrand:(0,s.default)((function(e){var t=this.data,a=t.hackPage,r=t.extentName,s=t.pagetype,n=e.currentTarget.dataset.item;c.Event.stat("evt","click","gzt_select_brand_click",{brandid:n.id,brandname:n.name}),wx.navigateTo({url:"/publicPackage/pages/select-car-serie/index?brandid=".concat(n.id,"&brandname=").concat(n.name,"&hackPage=").concat(a,"&extentName=").concat(r,"&pagetype=").concat(s)})}),500),tapSpec:function(){var e=this.data.specInfo;c.Event.stat("evt","click","gzt_select_spec_click",e);var t=getCurrentPages();t[t.length-2].setData({selectedUserCar:e}),wx.navigateBack()},getUserCarsData:function(){var e=this;return a(t().mark((function a(){var s,i,c,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,s=n.default.getUser(),i=getApp().globalData.imei,t.next=5,r.default.getUserCars({data:{ucuserauth:s?s.session:"",deviceid:i,_appid:"lightapp"}});case 5:if((c=t.sent).result&&c.result.list.length){t.next=8;break}throw c;case 8:o=c.result.list[0],e.setData({specInfo:o}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(0),console.error(t.t0);case 15:case"end":return t.stop()}}),a,null,[[0,12]])})))()},getUserSubmitDatas:function(){var e=this;return a(t().mark((function a(){var s,i,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=n.default.getUser(),t.prev=1,i={data:{count:1,bt:600,xxx:s&&s.phone?o(s.phone):"",_appid:"miniprogram"}},t.next=5,r.default.getCarCalution(i);case 5:0===(c=t.sent).returncode&&c.result&&c.result.length>0&&e.setData({specInfo:c.result[0]}),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(1),console.error(t.t0);case 12:case"end":return t.stop()}}),a,null,[[1,9]])})))()},getAllBrandList:function(){var s=this;return a(t().mark((function a(){var n,i,c,o,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,r.default.getBrand({data:{_appid:"miniprogram"}});case 3:return n=t.sent,console.log(n,"--allbrands"),i=n.result.brandlist,c=i.map((function(e){return{into:"jump__list-brand_"+e.firstletter,name:e.firstletter,tips:e.firstletter}})),o=i.splice(0,1),u=i,s.setData({brandItems:o,letterItems:c,hotBrandItems:n.result.hotbrandlist||[]},(function(){setTimeout((function(){s.setData({brandItems:[].concat(e(s.data.brandItems),e(u))})}),500)})),t.abrupt("return",n);case 13:t.prev=13,t.t0=t.catch(0),console.log(t.t0);case 16:case"end":return t.stop()}}),a,null,[[0,13]])})))()},handleScroll:function(e){!this.data.showLetterBar&&e.detail.scrollTop>200?this.setData({showLetterBar:!0}):this.data.showLetterBar&&e.detail.scrollTop<200&&this.setData({showLetterBar:!1})}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/select-oldcar/index.js'});require("publicPackage/pages/select-oldcar/index.js");$gwx1_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_10 || [];
function gz$gwx1_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_10=true;
var x=['./publicPackage/pages/select-province/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/select-province/index.wxml'] = [$gwx1_XC_10, './publicPackage/pages/select-province/index.wxml'];else __wxAppCode__['publicPackage/pages/select-province/index.wxml'] = $gwx1_XC_10( './publicPackage/pages/select-province/index.wxml' );
	;__wxRoute = "publicPackage/pages/select-province/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/select-province/index.js";define("publicPackage/pages/select-province/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=(e=require("../../../requests/request.js"))&&e.__esModule?e:{default:e};var n=getApp().AH_STAT;Page({data:{city:{current:"北京",show:!1,list:[],data:[],cityItems:[]}},onLoad:function(){n.Event.stat("evt","pv","auto_mini_tools_select_province_pv"),this.getProvince()},getProvince:function(){var e=this;return r(t().mark((function r(){var n,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.default.getProvince({});case 3:n=t.sent,i=n.result.provincelist||[],e.setData({"city.list":i}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.error(t.t0);case 11:case"end":return t.stop()}}),r,null,[[0,8]])})))()},intoViewStart:function(e){var t=e.target.dataset.into;this.setData({intoProvinceView:"jump__province_".concat(t)})},selectProvince:function(e){var t=e.currentTarget.dataset,r=t.provinceid,a=t.provincename;wx.navigateTo({url:"/publicPackage/pages/select-city/index?provinceid=".concat(r,"&provincename=").concat(a)})},searchChange:function(e){var t=e.detail.value,r=this.data.cityItems.filter((function(e){return e.name.indexOf(t)>-1}));t?this.setData({"city.show":!1,"city.data":r}):this.setData({"city.show":!1,"city.data":[]})}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/select-province/index.js'});require("publicPackage/pages/select-province/index.js");$gwx1_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_11 || [];
function gz$gwx1_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dealer-main'])
Z([[2,'==='],[[6],[[7],[3,'dealerList']],[3,'length']],[1,0]])
Z([3,'暂无数据'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_11=true;
var x=['./publicPackage/pages/select-quota-dealer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_11_1()
var oHC=_n('view')
_rz(z,oHC,'class',0,e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,1,e,s,gg)){lIC.wxVkey=1
var aJC=_n('app-nodata')
_rz(z,aJC,'text',2,e,s,gg)
_(lIC,aJC)
}
else{lIC.wxVkey=2
}
lIC.wxXCkey=1
lIC.wxXCkey=3
_(r,oHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/select-quota-dealer/index.wxml'] = [$gwx1_XC_11, './publicPackage/pages/select-quota-dealer/index.wxml'];else __wxAppCode__['publicPackage/pages/select-quota-dealer/index.wxml'] = $gwx1_XC_11( './publicPackage/pages/select-quota-dealer/index.wxml' );
	;__wxRoute = "publicPackage/pages/select-quota-dealer/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/select-quota-dealer/index.js";define("publicPackage/pages/select-quota-dealer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=a(require("../../../utils/debounce.js")),i=a(require("../../../component/moto-inquiry/moto-dealer-behaviors"));function a(e){return e&&e.__esModule?e:{default:e}}Page({behaviors:[i.default],data:{dealerList:[],dealerTotal:3},onLoad:function(e){var t=this,i=e.list;this.setData({dealerList:JSON.parse(i)},(function(){t.init()}))},init:function(){var e=this.data.dealerList.filter((function(e){return e.isChecked&&!e.becomeGray})).length;this.setData({dealerTotal:e})},selectDealer:(0,t.default)((function(t){var i=this.data.dealerList,a=t.currentTarget.dataset.index,n=i.filter((function(e){return e.isChecked&&!e.becomeGray})).length;if(i[a].becomeGray)wx.showToast({title:"已询价的经销商",icon:"none"});else if(i[a].isChecked&&1===i.filter((function(e){return e.isChecked&&!e.becomeGray})).length)wx.showToast({icon:"none",title:"最少选择1家"});else if(i[a].isChecked||3!==i.filter((function(e){return e.isChecked&&!e.becomeGray})).length){i[a].isChecked?n--:n++;var r="dealerList[".concat(a,"].isChecked");this.setData(e({dealerTotal:n},"".concat(r),!i[a].isChecked))}else wx.showToast({icon:"none",title:"最多可咨询3家经销商"})}),300),selectResult:(0,t.default)((function(){var e=this.data.dealerList.filter((function(e){return e.isChecked&&!e.becomeGray})).map((function(e){return e.dealerId}));if(e.length){var t=getCurrentPages();t[t.length-2].setData({dealersInfo:e}),wx.navigateBack()}else wx.showToast({icon:"none",title:"不可以不选"})}))});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/select-quota-dealer/index.js'});require("publicPackage/pages/select-quota-dealer/index.js");$gwx1_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_12 || [];
function gz$gwx1_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_12=true;
var x=['./publicPackage/pages/select-region/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/select-region/index.wxml'] = [$gwx1_XC_12, './publicPackage/pages/select-region/index.wxml'];else __wxAppCode__['publicPackage/pages/select-region/index.wxml'] = $gwx1_XC_12( './publicPackage/pages/select-region/index.wxml' );
	;__wxRoute = "publicPackage/pages/select-region/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/select-region/index.js";define("publicPackage/pages/select-region/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../../requests/request.js"))&&e.__esModule?e:{default:e};var r=getApp().AH_STAT;Page({data:{city:{current:"北京",show:!1,list:[],data:[]}},onLoad:function(e){var t=e.provinceid,a=e.provincename,i=e.cityid,n=e.cityname;this.setData({provinceid:t,provincename:a,cityid:i,cityname:n}),r.Event.stat("evt","pv","auto_mini_tools_select_region_pv",e),this.getArea()},getArea:function(){var e=this;return a(t().mark((function a(){var r,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.default.getArea({data:{cid:e.data.cityid}});case 3:r=t.sent,n=r.result||[],e.setData({"city.list":n}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.error(t.t0);case 11:case"end":return t.stop()}}),a,null,[[0,8]])})))()},selectCity:function(e){var t=this.data,a=t.provinceid,i=t.provincename,r=t.cityid,n=t.cityname,c=e.currentTarget.dataset,s={isCache:!0,id:r,name:n,cityid:r,cityname:n,provinceid:a,provincename:i,countyid:c.id,countyname:c.name};this.setSelectCityTimes();var o=getCurrentPages();o.forEach((function(e,t){t<o.length-1&&(e.data.selcity=s)})),wx.setStorageSync("selcity",s),wx.navigateBack({delta:3})},setSelectCityTimes:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],t=Date.parse(new Date)/(e?1e3:1);wx.setStorageSync("selectCityTimestamp",t)}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/select-region/index.js'});require("publicPackage/pages/select-region/index.js");$gwx1_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_13 || [];
function gz$gwx1_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_13=true;
var x=['./publicPackage/pages/selectBrand/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_13_1()
var bMC=_mz(z,'app-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,bMC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectBrand/index.wxml'] = [$gwx1_XC_13, './publicPackage/pages/selectBrand/index.wxml'];else __wxAppCode__['publicPackage/pages/selectBrand/index.wxml'] = $gwx1_XC_13( './publicPackage/pages/selectBrand/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectBrand/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectBrand/index.js";define("publicPackage/pages/selectBrand/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(t,e){if(!e&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var a=i(e);if(a&&a.has(t))return a.get(t);var n={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in t)if("default"!==o&&Object.prototype.hasOwnProperty.call(t,o)){var c=r?Object.getOwnPropertyDescriptor(t,o):null;c&&(c.get||c.set)?Object.defineProperty(n,o,c):n[o]=t[o]}n.default=t,a&&a.set(t,n);return n}(require("../../utils/api.js")),e=o(require("../../../utils/debounce.js")),a=o(require("../../../requests/request")),n=o(require("../../../utils/throttle.js")),r=require("../../../utils/ImageCommon.js");function o(t){return t&&t.__esModule?t:{default:t}}function i(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,a=new WeakMap;return(i=function(t){return t?a:e})(t)}var c=getApp(),l=c.AH_STAT,s=c.globalData.isIphoneX,u="";function h(e){var n=e.data,o=n.contentType,i=n.isnewenergy,c=n.fueltypedetail;if(i&&c)!function(t){a.default.getEvBrandData({data:{energytype:1,pm:1,pluginversion:"11.45.5"}}).then((function(e){if(0==e.returncode&&e.result&&e.result.brandlist.length){var a=e.result.brandlist.map((function(t){return t.firstletter=t.letter,t.branditems=t.list.map((function(t){return{logo:r.ImageCommon.ConvartImage(t.imgurl,"80x80_q100_"),id:t.id,name:t.name,state:t.state}})),t})),n=a.map((function(t){return t.letter}));t.setData({list:a,alphabet:n,current:n[0],networkAwait:!1},(function(){var e=wx.createSelectorQuery();e.selectAll(".letter__item").boundingClientRect((function(e){var a=e.map((function(t){return t.top}));t.data._tops=a})).exec(),e.select(".anchor-list").boundingClientRect((function(e){t.data._anchorHeight=e.height,t.data._anchorItemH=e.height/t.data.alphabet.length,t.data._anchorItemW=e.width,t.data._anchorTop=e.top})).exec()}))}else t.setData({networkAwait:!1,networkFailed:!0})})).catch((function(e){console.warn(e),t.setData({networkAwait:!1,networkFailed:!0})}))}(e);else{var l="getBrandList";"vr"===o&&(l="getVrBrandList"),t[l]({}).then((function(t){if(0==t.returncode&&t.result.length){var a=t.result.map((function(t){return t.branditems=t.branditems.map((function(t){return t.logo=r.ImageCommon.ConvartImage(t.logo,"80x80_q100_"),t})),t})),n=a.map((function(t){return t.firstletter}));e.setData({list:a,alphabet:n,current:n[0],networkAwait:!1},(function(){var t=wx.createSelectorQuery();t.selectAll(".letter__item").boundingClientRect((function(t){var a=t.map((function(t){return t.top}));e.data._tops=a})).exec(),t.select(".anchor-list").boundingClientRect((function(t){e.data._anchorHeight=t.height,e.data._anchorItemH=t.height/e.data.alphabet.length,e.data._anchorItemW=t.width,e.data._anchorTop=t.top})).exec()}))}else e.setData({networkAwait:!1,networkFailed:!0})})).catch((function(t){console.warn(t),e.setData({networkAwait:!1,networkFailed:!0})}))}}Page({data:{isIphoneX:s,networkAwait:!0,networkFailed:!1,list:[],current:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0,seriesDiff:!1,hackPage:"",extentName:"",contentType:"",resultName:"",isnewenergy:0,fueltypedetail:0},onLoad:function(t){l.Event.stat("evt","pv","auto_mini_tools_select_brand_pv",t),u="",this.__scrollTo=(0,n.default)(this._scrollTo,100,{}),this.__onScroll=(0,n.default)(this._onScroll,100,{}),this.data.hackPage=t.hackPage,this.data.seriesDiff=t.seriesDiff||!1,this.data.extentName=t.extentName||"all",this.data.contentType=t.contentType||"",this.data.resultName=t.resultName||"",this.data.isnewenergy=parseInt(t.isnewenergy)||0,this.data.fueltypedetail=parseInt(t.fueltypedetail)||0},onReady:function(){h(this)},onReload:function(){var t=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){h(t)}))},onScroll:function(t){this.data.touching||this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){}var a=this.data,n=a._tops,r=a.alphabet,o=e,i="";if(o<n[0])i=r[0];else for(var c=0,l=n.length;c<l-1;c++)o>=n[c]&&o<n[c+1]&&(i=r[c]);i||(i=r[r.length-1]),i!=a.current&&this.setData({current:i})},intoViewStart:function(t){u&&clearTimeout(u),this.__scrollTo(t)},_scrollTo:function(t){var e=this.data;this.data.touching=!0;var a=t.changedTouches[0].clientY;if(!(a<=e._anchorTop||a>=e._anchorTop+e._anchorHeight)){var n=Math.floor((a-e._anchorTop)/e._anchorItemH),r=e.alphabet[n];r!=e.current&&this.setData({current:r,intoView:r,touching:!0})}},intoViewEnd:function(){var t=this;u=setTimeout((function(){clearTimeout(u),t.data.touching=!1,t.setData({touching:!1})}),500)},tapSelectBrand:(0,e.default)((function(t){var e=this.data,a=e.seriesDiff,n=e.hackPage,r=e.extentName,o=e.contentType,i=e.resultName,c=e.isnewenergy,l=e.fueltypedetail,s=t.currentTarget.dataset.item;if("brand"===n){var u=getCurrentPages();return u[u.length-2].setData({selectedBrand:{brandid:s.id,brandname:s.name,logo:s.logo}}),void wx.navigateBack()}wx.navigateTo({url:"/publicPackage/pages/selectSeries/index?brandid=".concat(s.id,"&brandname=").concat(s.name,"&seriesDiff=").concat(a,"&hackPage=").concat(n,"&extentName=").concat(r,"&contentType=").concat(o,"&resultName=").concat(i,"&isnewenergy=").concat(c,"&fueltypedetail=").concat(l)})}),500)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectBrand/index.js'});require("publicPackage/pages/selectBrand/index.js");$gwx1_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_14 || [];
function gz$gwx1_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_14=true;
var x=['./publicPackage/pages/selectCity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectCity/index.wxml'] = [$gwx1_XC_14, './publicPackage/pages/selectCity/index.wxml'];else __wxAppCode__['publicPackage/pages/selectCity/index.wxml'] = $gwx1_XC_14( './publicPackage/pages/selectCity/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectCity/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectCity/index.js";define("publicPackage/pages/selectCity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../cityData.js"),n=(t=require("../../../utils/debounce.js"))&&t.__esModule?t:{default:t};var a=getApp().AH_STAT;Page({data:{},onLoad:function(t){a.Event.stat("evt","pv","auto_mini_tools_select_city_pv",t),this.data.provinceid=t.provinceid,this.data.provincename=t.provincename,function(t){var e=t.options.sendname,n=t.data.provinceid,a=[];if(i.cityData.map((function(t){t.list.map((function(t){t.id==parseInt(n)&&(a=t.list)}))})),e&&"finance"===e){var r=getCurrentPages(),c=r[r.length-3].data.buyCarCity,s=c.citys,d=c.pickCityList,o=[];if(s.length>0){var u=s.map((function(t){var e=Object.keys(t)[0];return{provinceId:parseInt(e),data:t[e]}})).filter((function(t){return t.provinceId===parseInt(n)}));o=u[0].data.map((function(t){return t.cityId}))}else if(d&&d.length>0){var p=d.filter((function(t){return t.provinceId===parseInt(n)}));o=p.map((function(t){return t.cityId}))}o&&o.length>0&&(a=a.filter((function(t){return o.indexOf(t.id)>=0})))}t.setData({cityList:a})}(this)},tapCity:(0,n.default)((function(t){var i=this.data,n=i.provinceid,a=i.provincename,r=this.options.renderKey,c=t.currentTarget.dataset.item,s={isCache:!0,provinceid:n,provincename:a,cityid:c.id,cityname:c.name,id:c.id,name:c.name},d=getCurrentPages(),o=d[d.length-3];r?o.setData(e({},r,s)):(wx.setStorageSync("selcity",s),o.setData({selectedCity:s})),wx.navigateBack({delta:2})}),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectCity/index.js'});require("publicPackage/pages/selectCity/index.js");$gwx1_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_15 || [];
function gz$gwx1_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cardinfo'])
Z([3,'flex-item'])
Z([[2,'||'],[[6],[[7],[3,'itemdata']],[3,'dealerTags']],[[4],[[5]]]])
Z([3,'index'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'from']],[1,'moto']],[[2,'==='],[[6],[[7],[3,'item']],[3,'tagType']],[1,1]]])
Z([[2,'!=='],[[7],[3,'from']],[1,'moto']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'from']],[1,'moto']],[[6],[[7],[3,'itemdata']],[3,'price']]])
Z([a,[3,'flex-item '],[[2,'?:'],[[2,'!=='],[[7],[3,'from']],[1,'moto']],[1,'flex-item-between'],[1,'']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'from']],[1,'moto']],[[6],[[7],[3,'itemdata']],[3,'distance']]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'from']],[1,'moto']],[[6],[[7],[3,'itemdata']],[3,'distance']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_15=true;
var x=['./publicPackage/pages/selectDealer/dealer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_15_1()
var oPC=_n('view')
_rz(z,oPC,'class',0,e,s,gg)
var cRC=_n('view')
_rz(z,cRC,'class',1,e,s,gg)
var oTC=_v()
_(cRC,oTC)
var cUC=function(lWC,oVC,aXC,gg){
var eZC=_v()
_(aXC,eZC)
if(_oz(z,4,lWC,oVC,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
return aXC
}
oTC.wxXCkey=2
_2z(z,2,cUC,e,s,gg,oTC,'item','index','index')
var hSC=_v()
_(cRC,hSC)
if(_oz(z,5,e,s,gg)){hSC.wxVkey=1
}
hSC.wxXCkey=1
_(oPC,cRC)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,6,e,s,gg)){fQC.wxVkey=1
}
var b1C=_n('view')
_rz(z,b1C,'class',7,e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,8,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,9,e,s,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(oPC,b1C)
fQC.wxXCkey=1
_(r,oPC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectDealer/dealer/index.wxml'] = [$gwx1_XC_15, './publicPackage/pages/selectDealer/dealer/index.wxml'];else __wxAppCode__['publicPackage/pages/selectDealer/dealer/index.wxml'] = $gwx1_XC_15( './publicPackage/pages/selectDealer/dealer/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectDealer/dealer/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectDealer/dealer/index.js";define("publicPackage/pages/selectDealer/dealer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{itemdata:Object,from:String},data:{isShow:!1},methods:{}});
},{isPage:false,isComponent:true,currentFile:'publicPackage/pages/selectDealer/dealer/index.js'});require("publicPackage/pages/selectDealer/dealer/index.js");$gwx1_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_16 || [];
function gz$gwx1_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'dealer-main'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'header__box'])
Z([[6],[[7],[3,'seriesTabs']],[3,'length']])
Z([3,'tabChange'])
Z([[7],[3,'current']])
Z([[7],[3,'seriesTabs']])
Z([3,'series'])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'dealerList']],[3,'length']],[[2,'&&'],[[2,'=='],[[7],[3,'selNavIndex']],[1,2]],[[2,'!'],[[7],[3,'isLocation']]]]],[[7],[3,'pageloading']]])
Z([[2,'&&'],[[7],[3,'isOffsite']],[[6],[[7],[3,'dealerList']],[3,'length']]])
Z([[7],[3,'sortShow']])
Z([[6],[[7],[3,'dealerList']],[3,'length']])
Z([[7],[3,'dealerList']])
Z([3,'index'])
Z([3,'selectDealerTap'])
Z([[7],[3,'index']])
Z([[7],[3,'from']])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'dealerList']],[3,'length']]],[[7],[3,'pageloading']]])
Z([[7],[3,'pageloading']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'selNavIndex']],[1,2]],[[2,'!'],[[7],[3,'isLocation']]]],[[2,'!'],[[7],[3,'pageloading']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'=='],[[7],[3,'selNavIndex']],[1,2]],[[2,'!'],[[7],[3,'isLocation']]]]],[[2,'!'],[[6],[[7],[3,'dealerList']],[3,'length']]]],[[2,'!'],[[7],[3,'pageloading']]]])
Z([3,'暂无结果，换个条件试试'])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_16=true;
var x=['./publicPackage/pages/selectDealer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_16_1()
var f5C=_mz(z,'page-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,f5C)
var c6C=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var lAD=_n('view')
_rz(z,lAD,'class',5,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,6,e,s,gg)){aBD.wxVkey=1
var oFD=_mz(z,'tabs',['bind:change',7,'current',1,'items',2,'tabName',3],[],e,s,gg)
_(aBD,oFD)
}
var tCD=_v()
_(lAD,tCD)
if(_oz(z,11,e,s,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(lAD,eDD)
if(_oz(z,12,e,s,gg)){eDD.wxVkey=1
}
var bED=_v()
_(lAD,bED)
if(_oz(z,13,e,s,gg)){bED.wxVkey=1
}
aBD.wxXCkey=1
aBD.wxXCkey=3
tCD.wxXCkey=1
eDD.wxXCkey=1
bED.wxXCkey=1
_(c6C,lAD)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,14,e,s,gg)){h7C.wxVkey=1
var xGD=_v()
_(h7C,xGD)
var oHD=function(cJD,fID,hKD,gg){
var cMD=_mz(z,'dealer',['bindtap',17,'data-index',1,'from',2,'itemdata',3],[],cJD,fID,gg)
_(hKD,cMD)
return hKD
}
xGD.wxXCkey=4
_2z(z,15,oHD,e,s,gg,xGD,'item','index','index')
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,21,e,s,gg)){o8C.wxVkey=1
var oND=_n('page-loading')
_rz(z,oND,'networkAwait',22,e,s,gg)
_(o8C,oND)
}
var c9C=_v()
_(c6C,c9C)
if(_oz(z,23,e,s,gg)){c9C.wxVkey=1
}
var o0C=_v()
_(c6C,o0C)
if(_oz(z,24,e,s,gg)){o0C.wxVkey=1
var lOD=_n('list-nodata')
_rz(z,lOD,'text',25,e,s,gg)
_(o0C,lOD)
}
h7C.wxXCkey=1
h7C.wxXCkey=3
o8C.wxXCkey=1
o8C.wxXCkey=3
c9C.wxXCkey=1
o0C.wxXCkey=1
o0C.wxXCkey=3
_(r,c6C)
var aPD=_mz(z,'app-privacy-setting',['bind:agree',26,'id',1],[],e,s,gg)
_(r,aPD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectDealer/index.wxml'] = [$gwx1_XC_16, './publicPackage/pages/selectDealer/index.wxml'];else __wxAppCode__['publicPackage/pages/selectDealer/index.wxml'] = $gwx1_XC_16( './publicPackage/pages/selectDealer/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectDealer/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectDealer/index.js";define("publicPackage/pages/selectDealer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/objectSpread2"),i=c(require("../../../service/getWxOpenId")),n=c(require("../../../requests/request.js")),s=c(require("../../../utils/debounce.js")),d=c(require("../../../service/location.js")),o=c(require("../../../component/moto-inquiry/moto-dealer-behaviors"));function c(e){return e&&e.__esModule?e:{default:e}}Page({behaviors:[o.default],data:{networkAwait:!0,networkFailed:!1,seriesid:0,specid:0,cityid:0,keyExt1:0,dealerIds:"",dealerList:[],currentDealerNum:0,seriesTabs:[],current:"",pageloading:!1,sortType:0,selNavIndex:0,sortShow:!1},onLoad:function(e){var t=e.from,r=e.dealerType,i=e.keyExt1,n=e.linkid,s=e.dealerIds,d=e.seriesid,o=e.specid,c=e.cityid,l=e.seriesInfo,u=e.taskId,p=e.dz,h=e.vgc,f=e.spliceDeliverId,g=e.renderKey;this.data.seriesid=d||0,this.data.specid=o||0,this.data.cityid=c||0,this.data.dealerType=r?1*r:0,this.data.dealerIds=s||"",this.data.from=t||"",this.data.keyExt1=i||0,this.data.linkid=n||"",this.data.taskId=u||"",this.data.dz=p||"",this.data.vgc=h||"",this.data.spliceDeliverId=f||"",this.data.renderKey=g||"";var v=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";try{return e=decodeURIComponent(e),(e=JSON.parse(e))&&e.length?e.map((function(e){return{seriesid:e.SeriesId,specid:e.SpecId,dealerid:e.DealerId,seriesname:e.SeriesName,key:e.SeriesId,value:e.SeriesName}})):[]}catch(e){return[]}}(l),k={};if(v.length&&(k={seriesTabs:v,currentDealerNum:v.length,current:v[0].key,dealerIds:v[0].dealerid.toString(),seriesid:v[0].seriesid,specid:v[0].specid}),this.setData(a({vgc:h,cityid:this.data.cityid},k)),this.data.from&&"moto"===this.data.from)return getApp().AH_STAT.Event.stat("evt","pv","auto_mini_moto_dealer_list_pv"),void this.onGetMotoDealers();getApp().AH_STAT.Event.stat("evt","pv","auto_mini_inquiry_dealers_pv"),"4|118|1780|0|205768|305204"!==this.data.linkid?(this.setData({sortShow:!h}),this.getDealers()):this.getCustomDealerList()},onShow:function(){2==this.data.selNavIndex&&0==this.data.dealerList.length&&this.getDealers()},onReload:function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){if(e.data.from&&"moto"===e.data.from)return getApp().AH_STAT.Event.stat("evt","pv","auto_mini_moto_dealer_list_pv"),void e.onGetMotoDealers();e.getDealers()}))},selectDealerTap:(0,s.default)((function(e){var t=this,a=this.data,i=a.dealerList,n=a.seriesTabs,s=a.current,d=e.currentTarget.dataset.index;if(i[d].isChecked&&1===i.filter((function(e){return e.isChecked})).length)wx.showToast({icon:"none",title:"最少选择1家"});else if(n.length){i.map((function(e){return e.isChecked=!1,e})),i[d].isChecked=!0;var o=n.findIndex((function(e){return e.seriesid===s}));n[o].dealerid=i[d].id,this.setData({dealerList:i,seriesTabs:n,dealerIds:i[d].id.toString()})}else{if(!i[d].isChecked&&5===i.filter((function(e){return e.isChecked})).length)return void wx.showToast({icon:"none",title:"最多可咨询5家经销商"});var c="dealerList[".concat(d,"].isChecked");this.setData(r({},"".concat(c),!i[d].isChecked),(function(){t.setData({currentDealerNum:t.data.dealerList.filter((function(e){return e.isChecked})).length})}))}}),300),tabChange:(0,s.default)((function(e){var t=this,r=e.detail,a=r.key,i=r.seriesid,n=r.specid,s=r.dealerid;i!==this.data.current&&this.setData({current:a,seriesid:i,specid:n,dealerIds:s.toString(),dealerList:[],pageloading:!0},(function(){setTimeout((function(){t.getDealers()}),200)}))}),200),selectResult:(0,s.default)((function(){var e=this.data,t=e.dealerList,a=e.seriesTabs,i=e.renderKey,n=t.filter((function(e){return e.isChecked})).map((function(e){return e.id}));if(n.length){var s=getCurrentPages(),d=a.map((function(e){return{seriesid:e.seriesid,specid:e.specid,dealerid:e.dealerid}})),o=i||"selectDealerIds";s[s.length-2].setData(r({},o,a.length?d:n),(function(){wx.navigateBack()}))}else wx.showToast({icon:"none",title:"不可以不选"})})),getDealers:function(r){var a=this;return t(e().mark((function t(){var i,s,o,c,l,u,p,h,f,g,v,k,m,D,w,I,x,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=a.data,s=i.seriesid,o=i.specid,c=i.cityid,l=i.dealerIds,u=i.seriesTabs,p=i.vgc,h=i.sortType,f=i.selNavIndex,!p){e.next=4;break}return a.getVgcDealers(),e.abrupt("return");case 4:return g=l?l.split(",").map((function(e){return parseInt(e)})):[],e.prev=5,v={data:{seriesIds:s,specIds:o,cityId:c,appKey:"leads",type:"ctrl",complement:1,sortType:h}},e.next=9,d.default.getLocation();case 9:if(k=e.sent,m=!!k.latitude,a.setData({isLocation:!!k.latitude}),1==f&&(v.data.sort=1),2!=f){e.next=18;break}if(m){e.next=18;break}return a.setData({dealerList:[]}),a.data.authUserLocation&&"openSetting"==r&&wx.showToast({icon:"none",title:"请开启APP位置权限"}),e.abrupt("return");case 18:return m&&(v.data.myLat=k.latitude,v.data.myLon=k.longitude),e.next=21,n.default.getDealerListFromCluePlatform(v);case 21:if(1!==(D=e.sent).status||!D.data){e.next=32;break}if(0!==(w=D.data.dealerList).length){e.next=26;break}throw D;case 26:return w=(w||[]).map((function(e,t){return e.isChecked=g.length?g.includes(e.id):t<3,e.distance&&(e.distance=parseFloat(e.distance).toFixed(2)),e.price&&(e.price=(e.price/1e4).toFixed(2)),e})),0==u.length&&(I=w.filter((function(e){return e.isChecked})).length,a.setData({currentDealerNum:I})),x=!1,w[0].cityId!=c&&(x=!0),a.setData({dealerList:w,networkAwait:!1,networkFailed:!1,isOffsite:x}),e.abrupt("return");case 32:throw D;case 35:e.prev=35,e.t0=e.catch(5),console.log("获取经销商信息",e.t0),y={dealerList:[],networkAwait:!1,networkFailed:!0},e.t0&&e.t0.data&&e.t0.data&&!e.t0.data.length&&(y.networkFailed=!1),a.setData(y);case 41:return e.prev=41,a.setData({pageloading:!1}),e.finish(41);case 44:case"end":return e.stop()}}),t,null,[[5,35,41,44]])})))()},getCustomDealerList:function(){var r=this;return t(e().mark((function t(){var s,d,o,c,l,u,p,h,f,g,v,k;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=r.data,d=s.dealerType,o=s.dealerIds,c=s.seriesid,l=s.cityid,(u=s.keyExt1)||console.error("是要获取定制经销商吗？"),p=o?o.split(",").map((function(e){return parseInt(e)})):[],h=[],e.prev=4,f={},1===d&&(f.dz=1,f.showSTD=1),2===d&&(f.dz=2),e.next=10,(0,i.default)();case 10:return g=e.sent,e.next=13,n.default.getCustomDealers(a(a({},f),{},{deliverId:u,openid:g,seriesId:c,cityId:l}));case 13:if(!(v=e.sent).returncode&&v.result&&v.result.length){e.next=16;break}throw v;case 16:h=(v.result||[]).map((function(e,t){var r=1*e.dealerId;return{id:e.dealerId,name:e.dealerName,address:e.address,cityId:e.cityId,isChecked:p.length?p.includes(r):t<3}})),e.next=22;break;case 19:e.prev=19,e.t0=e.catch(4),console.error("获取经销商信息",e.t0);case 22:k=h.filter((function(e){return e.isChecked})).length,r.setData({currentDealerNum:k}),r.setData({dealerList:h,networkAwait:!h.length,currentDealerNum:k});case 25:case"end":return e.stop()}}),t,null,[[4,19]])})))()},onGetMotoDealers:function(){var r=this;return t(e().mark((function t(){var a,i,n,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=r.data.dealerIds,i=a.split(",").map((function(e){return parseInt(e)})),e.prev=2,e.next=5,r.getMotoDealers();case 5:if(0!==(n=e.sent).length){e.next=8;break}throw n;case 8:n=(n||[]).map((function(e){return e.isChecked=i.indexOf(e.id)>=0,e})),s=n.filter((function(e){return e.isChecked})).length,r.setData({currentDealerNum:s,dealerList:n,networkAwait:!1}),e.next=17;break;case 13:e.prev=13,e.t0=e.catch(2),console.error(e.t0),r.setData({networkAwait:!1});case 17:case"end":return e.stop()}}),t,null,[[2,13]])})))()},getVgcDealers:function(){var r=this;return t(e().mark((function t(){var i,s,d,o,c,l,u,p,h,f,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=r.data,s=i.seriesid,d=i.cityid,o=i.dealerIds,c=i.taskId,l=i.dz,i.spliceDeliverId,u=o?o.split(","):[],e.prev=2,p={data:{appId:"smart_attention",seriesId:s,cityId:d,taskId:c,dz:l}},1==l&&(p.data.showSTD=1),e.next=7,n.default.dealerCustomizedList(p);case 7:if(!(0===(h=e.sent).returncode&&h.result&&h.result.length>0)){e.next=14;break}return f=((f=h.result)||[]).map((function(e,t){var i=e.dealerId;return r.data.spliceDeliverId&&e.deliverId&&(i=e.dealerId+"_"+e.deliverId),a(a({},e),{},{id:i,name:e.dealerName,isChecked:u.length?u.includes(i):t<3,address:""})})),g=f.filter((function(e){return e.isChecked})).length,r.setData({currentDealerNum:g,dealerList:f,networkAwait:!1}),e.abrupt("return");case 14:e.next=20;break;case 16:e.prev=16,e.t0=e.catch(2),console.log("获取经销商信息",e.t0),r.setData({dealerList:[],networkAwait:!1,networkFailed:!0});case 20:case"end":return e.stop()}}),t,null,[[2,16]])})))()},navClick:function(e){var t=this,r=e.currentTarget.dataset.index,a=r;1==r&&(a=0),this.data.selNavIndex!=r&&(this.setData({pageloading:!0,selNavIndex:r,sortType:a,dealerList:[]},(function(){t.getDealers()})),wx.pageScrollTo({scrollTop:0,duration:0}))},locationBtnClick:function(){var r=this;return t(e().mark((function a(){return e().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!getApp().globalData.refusePrivacySetting){a.next=3;break}return getApp().privacySetting(),a.abrupt("return");case 3:wx.getSetting({success:function(){var a=t(e().mark((function t(a){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("getSetting1",a),!a.authSetting["scope.userLocation"]){e.next=5;break}return r.data.authUserLocation=!0,r.getDealers("openSetting"),e.abrupt("return");case 5:wx.openSetting({success:function(e){e.authSetting["scope.userLocation"]&&(r.data.authUserLocation=!0,r.getDealers("openSetting"))}});case 6:case"end":return e.stop()}}),t)})));return function(e){return a.apply(this,arguments)}}(),fail:function(){wx.openSetting({success:function(e){e.authSetting["scope.userLocation"]&&r.getDealers()}})}});case 4:case"end":return a.stop()}}),a)})))()},privacyAgree:function(){this.getDealers()}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectDealer/index.js'});require("publicPackage/pages/selectDealer/index.js");$gwx1_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_17 || [];
function gz$gwx1_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_17=true;
var x=['./publicPackage/pages/selectDealer/tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectDealer/tabs/index.wxml'] = [$gwx1_XC_17, './publicPackage/pages/selectDealer/tabs/index.wxml'];else __wxAppCode__['publicPackage/pages/selectDealer/tabs/index.wxml'] = $gwx1_XC_17( './publicPackage/pages/selectDealer/tabs/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectDealer/tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectDealer/tabs/index.js";define("publicPackage/pages/selectDealer/tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};Component({options:{addGlobalClass:!0},properties:{golbalClassName:String,tabName:String,current:{type:String},items:{type:Array}},data:{},methods:{changeScroll:function(){var t=this.data,e=t.current,a=t.items;if(0!==a.length){var r=a.map((function(t){return t.key})).indexOf(e),n=r<=1?0:r-2;this.setData({scrollCurrent:a[n].key})}},navClick:(0,e.default)((function(t){var e=t.currentTarget.dataset,a=e.obj,r=e.obj,n=r.value,i=r.clickEvent;this.triggerEvent("change",a),i&&getApp().ah_stat().Event.stat("evt","click",i,n)}),300)}});
},{isPage:false,isComponent:true,currentFile:'publicPackage/pages/selectDealer/tabs/index.js'});require("publicPackage/pages/selectDealer/tabs/index.js");$gwx1_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_18 || [];
function gz$gwx1_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'品牌'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'onScroll'])
Z([3,'pageScroll newCarScroll'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'current']])
Z(z[0])
Z([[7],[3,'pageHeight']])
Z([[7],[3,'listBrandShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_18=true;
var x=['./publicPackage/pages/selectMotoBrand/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_18_1()
var bSD=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,bSD)
var oTD=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oTD)
var xUD=_mz(z,'scroll-view',['bindscroll',6,'class',1,'hidden',2,'scrollIntoView',3,'scrollY',4,'style',5],[],e,s,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,12,e,s,gg)){oVD.wxVkey=1
}
oVD.wxXCkey=1
_(r,xUD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectMotoBrand/index.wxml'] = [$gwx1_XC_18, './publicPackage/pages/selectMotoBrand/index.wxml'];else __wxAppCode__['publicPackage/pages/selectMotoBrand/index.wxml'] = $gwx1_XC_18( './publicPackage/pages/selectMotoBrand/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectMotoBrand/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectMotoBrand/index.js";define("publicPackage/pages/selectMotoBrand/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=u(require("../../../requests/request")),n=u(require("../../../utils/debounce.js")),o=u(require("../../../utils/throttle.js")),i=u(require("../../../utils/cache/cacheutil")),s=u(require("../../../utils/util")),c=require("../../../utils/ImageCommon.js");function u(t){return t&&t.__esModule?t:{default:t}}var l="",h=!1,d=!1,f=!1,p=!1;Page({data:{tabsHeight:0,pageHeight:"",networkAwait:!1,networkFailed:!1,current:"jump__moto_A",colorCurrent:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0,anchorHide:!0,brandList:[],brandListTop:0,listBrandShow:!1,showForSale:!1},onLoad:function(t){this.setData(a({},t))},onShow:function(){var a=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:0===a.data.brandList.length&&a.getMotoInfo();case 2:case"end":return t.stop()}}),e)})))()},getNetWork:function(){return new Promise((function(t){wx.getNetworkType({success:function(e){"none"===e.networkType?t(!1):t(!0)}})}))},onReload:(0,n.default)((function(){var t=this;this.setData({networkFailed:!1,brandList:[]},(function(){t.getMotoInfo()}))}),300),getMotoInfo:function(){var a=this;return e(t().mark((function e(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.getNetWork();case 2:if(t.sent){t.next=6;break}return a.setData({networkFailed:!0}),t.abrupt("return");case 6:return l="",a.__scrollTo=(0,o.default)(a._scrollTo,100,{}),a.__onScroll=(0,o.default)(a._onScroll,100,{}),t.next=11,a.getBrandList();case 11:(r=wx.createSelectorQuery().in(a)).select(".list-brand").boundingClientRect(),r.exec((function(t){if(t&&t.length){if(!t[0]||!t[0].top)return;a.setData({brandListTop:t[0].top||0})}})),a.__loaded=!0;case 15:case"end":return t.stop()}}),e)})))()},getBrandList:function(){var a=arguments,n=this;return e(t().mark((function e(){var o,s,u,l,h,d,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=a.length>0&&void 0!==a[0]&&a[0],s=n.data.showForSale,!n.setCacheData(s)){t.next=4;break}return t.abrupt("return");case 4:return t.prev=4,t.next=7,r.default.getMotoNewAllBrandList({data:{}});case 7:if(0!==(u=t.sent).returncode){t.next=21;break}if(l=[],h=u.result,d=[],h.brandlist.map((function(t){l.includes(t.firstletter)||(l.push(t.firstletter),d.push({firstletter:t.firstletter,branditems:[]})),d.map((function(e){t.firstletter===e.firstletter&&e.branditems.push(t)}))})),d=d.map((function(t){return t.branditems=t.branditems.map((function(t){return t.logo=c.ImageCommon.ConvartImage(t.logo,"80x80_q100_"),t})),t})),console.log(d,"lists"),f=l,s?(i.default.put(i.default.MotoNewCarForSaleBrandList,d,46800),i.default.put(i.default.MotoNewCarForSaleAlphabet,f,46800)):(i.default.put(i.default.MotoNewCarBrandList,d,46800),i.default.put(i.default.MotoNewCarAlphabet,f,46800)),!o){t.next=20;break}return n.setData({brandList:d}),t.abrupt("return");case 20:n.setData({brandList:d,alphabet:f,current:"jump__moto_".concat(f[0])},(function(){n.contentPosition()}));case 21:t.next=26;break;case 23:t.prev=23,t.t0=t.catch(4),console.log(t.t0);case 26:case"end":return t.stop()}}),e,null,[[4,23]])})))()},setCacheData:function(t){var e=this;return t&&h?(this.setData({brandList:h,alphabet:f},(function(){e.contentPosition()})),!0):!t&&d?(this.setData({brandList:d,alphabet:p},(function(){e.contentPosition()})),!0):(h=wx.getStorageSync(i.default.MotoNewCarForSaleBrandList).data,d=wx.getStorageSync(i.default.MotoNewCarBrandList).data,f=wx.getStorageSync(i.default.MotoNewCarForSaleAlphabet).data,p=wx.getStorageSync(i.default.MotoNewCarAlphabet).data,!1)},contentPosition:function(){var t=this;setTimeout((function(){var e=t.createSelectorQuery();e.selectAll(".letter__item").boundingClientRect((function(e){var a=e.map((function(t){return t.top}));t.data._tops=a})).exec(),e.select(".anchor-list").boundingClientRect((function(e){t.data._anchorHeight=e.height,t.data._anchorItemH=e.height/t.data.alphabet.length,t.data._anchorItemW=e.width,t.data._anchorTop=e.top})).exec()}),500)},onScroll:function(t){this.data.touching||this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){}var a=this.data.brandListTop,r=this.data,n=r._tops,o=r.alphabet,i=r.anchorHide,s=e+r.tabsHeight;i&&s>300&&this.setData({anchorHide:!1}),!i&&s<300&&this.setData({anchorHide:!0});var c="";if(s<n[0])c=o[0];else for(var u=0,l=n.length;u<l-1;u++)s>=n[u]&&s<n[u+1]&&(c=o[u]);c||(c=o[o.length-1]),c!=r.colorCurrent&&this.setData({colorCurrent:"".concat(c)}),s>=a?this.setData({listBrandShow:!0}):this.setData({listBrandShow:!1})},intoViewStart:function(t){l&&clearTimeout(l),this.__scrollTo(t)},_scrollTo:function(t){var e=this.data,a=t.changedTouches[0].clientY;if(!(a<=e._anchorTop||a>=e._anchorTop+e._anchorHeight)){var r=Math.floor((a-e._anchorTop)/e._anchorItemH),n=e.alphabet[r];n!=e.current&&this.setData({current:"jump__moto_".concat(n),colorCurrent:"".concat(n),touching:!0,listBrandShow:!0})}},intoViewEnd:function(){var t=this;l=setTimeout((function(){clearTimeout(l),t.data.touching=!1,t.setData({touching:!1})}),1e3)},tapBrandItem:(0,n.default)((function(t){var e=t.currentTarget.dataset.item,a=e.id,r=e.name,n=e.logo,o=s.default.setQueryParam({selectPage:"moto",id:a,name:r,logo:n,openFrom:this.data.openFrom});wx.navigateTo({url:"/car-package/pages/moto-list/index".concat(o)})}),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectMotoBrand/index.js'});require("publicPackage/pages/selectMotoBrand/index.js");$gwx1_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_19 || [];
function gz$gwx1_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'navigationHidden']])
Z([3,'选择车型'])
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_19=true;
var x=['./publicPackage/pages/selectMotoSpec/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_19_1()
var cXD=_mz(z,'app-navigation',['back',0,'home',1,'navigationHidden',1,'title',2],[],e,s,gg)
_(r,cXD)
var hYD=_mz(z,'pageLoading',['bind:reload',4,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,hYD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectMotoSpec/index.wxml'] = [$gwx1_XC_19, './publicPackage/pages/selectMotoSpec/index.wxml'];else __wxAppCode__['publicPackage/pages/selectMotoSpec/index.wxml'] = $gwx1_XC_19( './publicPackage/pages/selectMotoSpec/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectMotoSpec/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectMotoSpec/index.js";define("publicPackage/pages/selectMotoSpec/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=n(require("../../../requests/request")),s=n(require("../../../utils/util")),i=n(require("../../../service/favorite.js"));function n(e){return e&&e.__esModule?e:{default:e}}Page({data:{specList:[],networkAwait:!0,networkFailed:!1},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onLoad:function(e){this.setData(a({},e)),this.GetMotoSpecList()},reloadData:function(){this.GetMotoSpecList()},tapSpec:function(e){var t=e.currentTarget.dataset.item;t.seriesid=this.data.seriesid,t.seriesname=this.data.seriesName,t.specid=t.id,t.specname=t.name,t.price=t.specprice,t.name="".concat(this.data.seriesName||this.data.name," ").concat(t.name),t.outPrice=s.default.outputdollars(t.specprice);var a=this.data.openFrom,r={pageLength:"pk"===a?4:2,delta:"pk"===a?3:1},n=getCurrentPages();n[n.length-r.pageLength].setData({selectedSpec:t}),i.default.putMotoContrast({id:t.id,seriesid:parseInt(this.data.seriesid),seriesname:this.data.seriesName,specid:parseInt(t.id),specname:t.name,specprice:t.specprice,state:t.state}),wx.navigateBack({delta:r.delta})},GetMotoSpecList:function(){var s=this;return t(e().mark((function t(){var i,n,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=s.data.seriesid,e.prev=1,e.next=4,r.default.getMotoSpecGroupList({data:{seriesid:i}});case 4:if(0===(n=e.sent).returncode){e.next=7;break}return e.abrupt("return");case 7:n.result.yearlist.reverse(),c=[],n.result.yearlist.map((function(e){e.speclist.map((function(e){c.push(a({},e))}))})),s.setData({specList:c,networkAwait:!1}),e.next=17;break;case 13:e.prev=13,e.t0=e.catch(1),console.error(e.t0),s.setData({networkAwait:!1,networkFailed:!0});case 17:case"end":return e.stop()}}),t,null,[[1,13]])})))()}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectMotoSpec/index.js'});require("publicPackage/pages/selectMotoSpec/index.js");$gwx1_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_20 || [];
function gz$gwx1_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_20=true;
var x=['./publicPackage/pages/selectProvince/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectProvince/index.wxml'] = [$gwx1_XC_20, './publicPackage/pages/selectProvince/index.wxml'];else __wxAppCode__['publicPackage/pages/selectProvince/index.wxml'] = $gwx1_XC_20( './publicPackage/pages/selectProvince/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectProvince/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectProvince/index.js";define("publicPackage/pages/selectProvince/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../cityData.js"),e=a(require("../../../utils/debounce.js")),n=a(require("../../../utils/throttle.js"));function a(t){return t&&t.__esModule?t:{default:t}}var i=getApp(),r=i.AH_STAT,o=i.globalData.isIphoneX,c="";Page({data:{isIphoneX:o,letterData:t.letterData,provinces:t.cityData,current:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0},onLoad:function(t){r.Event.stat("evt","pv","auto_mini_tools_select_province_pv",t),c="",this.__scrollTo=(0,n.default)(this._scrollTo,100,{}),this.__onScroll=(0,n.default)(this._onScroll,100,{}),this.handleCityData(t)},onReady:function(){},onScroll:function(t){this.data.touching||this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){}var n=this.data,a=n._tops,i=n.alphabet,r=e,o="";if(r<a[0])o=i[0];else for(var c=0,l=a.length;c<l-1;c++)r>=a[c]&&r<a[c+1]&&(o=i[c]);o||(o=i[i.length-1]),o!=n.current&&this.setData({current:o})},intoViewStart:function(t){c&&clearTimeout(c),this.__scrollTo(t)},_scrollTo:function(t){var e=this.data;this.data.touching=!0;var n=t.changedTouches[0].clientY;if(!(n<=e._anchorTop||n>=e._anchorTop+e._anchorHeight)){var a=Math.floor((n-e._anchorTop)/e._anchorItemH),i=e.alphabet[a];i!=e.current&&this.setData({current:i,intoView:i,touching:!0})}},intoViewEnd:function(){var t=this;c=setTimeout((function(){clearTimeout(c),t.data.touching=!1,t.setData({touching:!1})}),500)},tapProvince:(0,e.default)((function(t){var e=this.options,n=e.sendname,a=e.renderKey,i=e.selectProvince;n=n||"",a=a||"";var r=t.currentTarget.dataset,o=r.pid,c=r.pname;if(i){var l=getCurrentPages();return l[l.length-2].setData({selectProvince:{provinceid:o,provincename:c}}),void wx.navigateBack()}wx.navigateTo({url:"/publicPackage/pages/selectCity/index?sendname=".concat(n,"&renderKey=").concat(a,"&provinceid=").concat(o,"&provincename=").concat(c)})}),300),handleCityData:function(t){var e=this,n=this.data,a=n.letterData,i=n.provinces;if("finance"===t.sendname){var r=getCurrentPages(),o=r[r.length-2].data.buyCarCity,c=o.citys,l=o.pickCityList,s=[];c.length>0?s=c.map((function(t){var e=Object.keys(t)[0];return parseInt(e)})):l&&l.length>0&&(s=l.map((function(t){return t.provinceId}))),s&&s.length>0&&(i=i.map((function(t){return t.list=t.list.filter((function(t){return s.indexOf(t.id)>=0})),t})).filter((function(t){return t.list.length>0})),a=i.map((function(t){return t.into})))}this.setData({provinces:i,letterData:a},(function(){var t=e,n=wx.createSelectorQuery();t.setData({alphabet:a},(function(){n.selectAll(".pro-list__letter").boundingClientRect((function(e){var n=e.map((function(t){return t.top}));t.data._tops=n})).exec(),n.select(".anchor-list").boundingClientRect((function(e){t.data._anchorHeight=e.height,t.data._anchorItemH=e.height/t.data.alphabet.length,t.data._anchorItemW=e.width,t.data._anchorTop=e.top})).exec()}))}))}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectProvince/index.js'});require("publicPackage/pages/selectProvince/index.js");$gwx1_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_21 || [];
function gz$gwx1_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[7],[3,'seriesDiff']])
Z([[7],[3,'tabCurrent']])
Z([3,'tabActiveChange'])
Z([1,true])
Z([[7],[3,'tabList']])
Z([[2,'==='],[[7],[3,'extentName']],[1,'zaishou']])
Z([[2,'==='],[[6],[[7],[3,'sellseries']],[3,'length']],[1,0]])
Z([3,'暂无在售车系'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'sellseries']],[3,'length']],[1,0]],[[2,'==='],[[6],[[7],[3,'unsellseries']],[3,'length']],[1,0]]])
Z([3,'暂无车系'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_21=true;
var x=['./publicPackage/pages/selectSeries/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_21_1()
var a4D=_mz(z,'app-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,a4D)
var o2D=_v()
_(r,o2D)
if(_oz(z,3,e,s,gg)){o2D.wxVkey=1
var t5D=_mz(z,'app-tab-list',['activeTab',4,'bind:switch',1,'fixed',2,'tabs',3],[],e,s,gg)
_(o2D,t5D)
}
var l3D=_v()
_(r,l3D)
if(_oz(z,8,e,s,gg)){l3D.wxVkey=1
var e6D=_v()
_(l3D,e6D)
if(_oz(z,9,e,s,gg)){e6D.wxVkey=1
var b7D=_n('app-nodata')
_rz(z,b7D,'text',10,e,s,gg)
_(e6D,b7D)
}
e6D.wxXCkey=1
e6D.wxXCkey=3
}
else{l3D.wxVkey=2
var o8D=_v()
_(l3D,o8D)
if(_oz(z,11,e,s,gg)){o8D.wxVkey=1
var x9D=_n('app-nodata')
_rz(z,x9D,'text',12,e,s,gg)
_(o8D,x9D)
}
o8D.wxXCkey=1
o8D.wxXCkey=3
}
o2D.wxXCkey=1
o2D.wxXCkey=3
l3D.wxXCkey=1
l3D.wxXCkey=3
l3D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectSeries/index.wxml'] = [$gwx1_XC_21, './publicPackage/pages/selectSeries/index.wxml'];else __wxAppCode__['publicPackage/pages/selectSeries/index.wxml'] = $gwx1_XC_21( './publicPackage/pages/selectSeries/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectSeries/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectSeries/index.js";define("publicPackage/pages/selectSeries/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=l(t);if(r&&r.has(e))return r.get(e);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=a?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(n,i,s):n[i]=e[i]}n.default=e,r&&r.set(e,n);return n}(require("../../utils/api.js")),n=s(require("../../../utils/debounce.js")),a=s(require("../../../requests/request")),i=s(require("../../../service/location"));function s(e){return e&&e.__esModule?e:{default:e}}function l(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(l=function(e){return e?r:t})(e)}var u,c=getApp(),o=c.AH_STAT,d=c.globalData.isIphoneX;function f(e){var t=e.data,n=t.brandid,i=t.extentName,s=t.contentType,l=t.isnewenergy,u=t.fueltypedetail;if(l&&u)!function(e){var t=e.data,r=t.brandid,n=t.cityInfo.cityid,i={data:{brandid:r,pm:1,from:1,pluginversion:"11.45.5",energytype:1,cityid:n}};a.default.getEvSeriesData(i).then((function(t){0==t.returncode&&t.result?(t.result.fctlist=(t.result.fctlist||[]).map((function(e){var t=e.serieslist.length&&e.serieslist.map((function(e){return{id:e.id,levelId:e.levelid,levelName:e.levelname,pnglogo:e.imgurl,name:e.name,seriesState:e.state,seriesprice:e.price}}))||!1;return{fctid:e.id,fctname:e.name,serieslist:t}})).filter((function(e){return e})),e.setData({sellseries:t.result.fctlist||[],networkAwait:!1})):e.setData({networkAwait:!1,networkFailed:!0})})).catch((function(t){console.error(t),e.setData({networkAwait:!1,networkFailed:!0})}))}(e);else{var c={brandid:n},o="getSeriesListByBrandId";"vr"===s&&(o="getVrSeriesListByBrandId",c={brandId:n}),r[o](c).then((function(t){0==t.returncode&&t.result?(t.result.sellseries=(t.result.sellseries||[]).map((function(e){return"203040"===i&&(e.serieslist=e.serieslist.filter((function(e){return[20,30,40].includes(e.seriesState)}))),!!e.serieslist.length&&e})).filter((function(e){return e})),t.result.unsellseries=(t.result.unsellseries||[]).map((function(e){return e.serieslist=e.serieslist.filter((function(e){return 0!==e.seriesState})),"zaishou"===i&&(e.serieslist=e.serieslist.filter((function(e){return 20===e.seriesState||30===e.seriesState}))),"zaishouyushou"===i&&(e.serieslist=e.serieslist.filter((function(e){return 10===e.seriesState||20===e.seriesState||30===e.seriesState}))),"203040"===i&&(e.serieslist=e.serieslist.filter((function(e){return[20,30,40].includes(e.seriesState)}))),!!e.serieslist.length&&e})).filter((function(e){return e})),e.setData({sellseries:t.result.sellseries||[],unsellseries:t.result.unsellseries||[],networkAwait:!1})):e.setData({networkAwait:!1,networkFailed:!0})})).catch((function(t){console.error(t),e.setData({networkAwait:!1,networkFailed:!0})}))}}Page({data:{isIphoneX:d,networkAwait:!0,networkFailed:!1,tabCurrent:0,tabList:[{key:"sell",value:"在售"},{key:"unsell",value:"未售/停售"}],brandid:"",brandname:"",sellseries:"",unsellseries:"",seriesDiff:!1,hackPage:"",extentName:"",contentType:"",resultName:"",isnewenergy:0,fueltypedetail:0},onLoad:function(e){o.Event.stat("evt","pv","auto_mini_tools_select_brand_pv",e);var t=e.brandid,r=e.brandname,n=e.seriesDiff,a=e.hackPage,i=e.extentName,s=e.contentType,l=e.resultName;this.data.brandid=t,this.data.brandname=r,this.data.hackPage=a,this.data.contentType=s||"",this.data.resultName=l||"",this.data.isnewenergy=parseInt(e.isnewenergy)||0,this.data.fueltypedetail=parseInt(e.fueltypedetail)||0,this.setData({seriesDiff:n&&"true"===n||!1,extentName:i||"all"})},onReady:(u=t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getLocationInfo();case 2:f(this);case 3:case"end":return e.stop()}}),t,this)}))),function(){return u.apply(this,arguments)}),onReload:function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){f(e)}))},getLocationInfo:function(){var r=this;return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.default.getArea();case 2:n=e.sent,r.data.cityInfo=n,r.setData({cityInfo:n});case 5:case"end":return e.stop()}}),t)})))()},tabActiveChange:(0,n.default)((function(e){var t=e.detail.current;this.setData({tabCurrent:t})})),tapSelectSeries:(0,n.default)((function(e){var t=this.data,r=t.brandid,n=t.brandname,a=t.hackPage,i=t.extentName,s=t.contentType,l=t.resultName,u=t.isnewenergy,c=t.fueltypedetail,o=e.currentTarget.dataset.item;if("vr"!==s)if("instructions"!==l)if("pic"!==l){var d={brandid:r,brandname:n,seriesid:o.id,seriesname:o.name},f="/publicPackage/pages/selectSpec/index?";if(r&&(f="".concat(f,"brandid=").concat(r,"&brandname=").concat(n,"&")),"series"==a){var p=getCurrentPages();return p[p.length-3].setData({selectedSeries:d}),void wx.navigateBack({delta:2})}wx.navigateTo({url:"".concat(f,"seriesid=").concat(o.id,"&seriesname=").concat(o.name,"&extentName=").concat(i,"&isnewenergy=").concat(u,"&fueltypedetail=").concat(c)})}else wx.navigateTo({url:"/car-package/pages/pic/list/index?seriesid=".concat(o.id)});else wx.navigateTo({url:"/car-package/pages/instructions/list/index?seriesid=".concat(o.id)});else this.toVrDetail(o)})),toVrDetail:function(n){var a=this;return t(e().mark((function t(){var i,s,l,u,c,o,d,f,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=a.data.resultName,s=n.seriesid,e.prev=2,e.next=5,r.getVrUrlBySeriesId({category:"car",seriesid:s});case 5:if(0!==(l=e.sent).returncode){e.next=15;break}if(u=l.result,c=u.ExtInfo,o=u.HasExterior,d=u.HasInterior,f=u.IntInfo,p="","vrExt"===i&&o&&(p="".concat(c[0].ShowUrl,"&pagesrc=miniprogram")),"vrInt"===i&&d&&(p="".concat(f[0].ShowUrl,"&pagesrc=miniprogram")),p){e.next=14;break}return console.log("没有地址"),e.abrupt("return");case 14:wx.navigateTo({url:"/pages/h5/index?url=".concat(encodeURIComponent(p))});case 15:e.next=19;break;case 17:e.prev=17,e.t0=e.catch(2);case 19:case"end":return e.stop()}}),t,null,[[2,17]])})))()}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectSeries/index.js'});require("publicPackage/pages/selectSeries/index.js");$gwx1_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_22 || [];
function gz$gwx1_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'padding66'],[1,'']]])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[2,'&&'],[[7],[3,'selectAll']],[[6],[[7],[3,'list']],[3,'length']]])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'extentName']],[1,'all']],[1,'暂无车型'],[1,'暂无在售车型']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_22=true;
var x=['./publicPackage/pages/selectSpec/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_22_1()
var fAE=_mz(z,'app-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,fAE)
var cBE=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,5,e,s,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(cBE,oDE)
if(_oz(z,6,e,s,gg)){oDE.wxVkey=1
var cEE=_n('app-nodata')
_rz(z,cEE,'text',7,e,s,gg)
_(oDE,cEE)
}
hCE.wxXCkey=1
oDE.wxXCkey=1
oDE.wxXCkey=3
_(r,cBE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectSpec/index.wxml'] = [$gwx1_XC_22, './publicPackage/pages/selectSpec/index.wxml'];else __wxAppCode__['publicPackage/pages/selectSpec/index.wxml'] = $gwx1_XC_22( './publicPackage/pages/selectSpec/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectSpec/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectSpec/index.js";define("publicPackage/pages/selectSpec/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray");require("../../../@babel/runtime/helpers/Arrayincludes");var t=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=i(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var u=n?Object.getOwnPropertyDescriptor(e,s):null;u&&(u.get||u.set)?Object.defineProperty(a,s,u):a[s]=e[s]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api.js")),r=n(require("../../../utils/debounce.js")),a=n(require("../../../requests/request"));function n(e){return e&&e.__esModule?e:{default:e}}function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(i=function(e){return e?r:t})(e)}var s=getApp(),u=s.AH_STAT,c=s.globalData.isIphoneX;function l(r){var n=r.data,i=n.extentName,s=n.isnewenergy,u=n.fueltypedetail;if(s&&u)!function(e){var t={data:{seriesid:e.data.seriesid,pm:1,type:"0x001f",pluginversion:"11.45.5",energytype:1}};a.default.getEvSpecData(t).then((function(t){if(0==t.returncode&&t.result){var r=(t.result.list||[]).map((function(e){var t=e.speclist.length&&e.speclist.map((function(e){return{id:e.id,dealerprice:e.price,name:e.name}})).filter((function(e){return e}))||[];return{name:e.name,specitems:t}}));e.setData({list:r,networkAwait:!1})}else e.setData({networkAwait:!1,networkFailed:!0})})).catch((function(t){console.error(t),e.setData({networkAwait:!1,networkFailed:!0})}))}(r);else{var c={seriesid:r.data.seriesid,cityId:r.data.cityId};t.getSpecListBySeriesId(c).then((function(t){if(0==t.returncode&&t.result){var a=function(t){var r=[];return t.map((function(t){r=[].concat(e(r),e(t))})),r}(t.result.map((function(e){return e.specgroup=e.specgroup.map((function(e){return"zaishou"===i&&(e.specitems=e.specitems.filter((function(e){return 20===e.state||30===e.state}))),"zaishouyushou"===i&&(e.specitems=e.specitems.filter((function(e){return 10===e.state||20===e.state||30===e.state}))),"jijiang"===i&&(e.specitems=e.specitems.filter((function(e){return!![20,30].includes(e.state)||10===e.state&&e.price.indexOf("万")>=0}))),"203040"===i&&(e.specitems=e.specitems.filter((function(e){return[20,30,40].includes(e.state)}))),e.specitems.length>0&&e})).filter((function(e){return e})),e.specgroup.length?e.specgroup:[]})));r.setData({list:a,networkAwait:!1})}else r.setData({networkAwait:!1,networkFailed:!0})})).catch((function(e){console.error(e),r.setData({networkAwait:!1,networkFailed:!0})}))}}Page({data:{isIphoneX:c,networkAwait:!0,networkFailed:!1,cityId:110100,brandid:"",seriesid:"",current:0,list:[],selectAll:!1,extentName:"all",isnewenergy:0,fueltypedetail:0},onLoad:function(e){u.Event.stat("evt","pv","auto_mini_tools_select_spec_pv",e);var t=e.brandid,r=e.brandname,a=e.seriesid,n=e.seriesname,i=e.specid,s=e.extentName,c=e.selectAll;this.data.brandid=t||0,this.data.brandname=r||"",this.data.seriesid=a||0,this.data.seriesname=n||"",this.data.isnewenergy=parseInt(e.isnewenergy)||0,this.data.fueltypedetail=parseInt(e.fueltypedetail)||0,this.setData({extentName:s||"all",selectAll:!!c,current:i?parseInt(i):0})},onReady:function(){l(this)},onReload:function(){var e=this;this.setData({networkAwait:!0,networkFailed:!1},(function(){l(e)}))},tapSelectSpec:(0,r.default)((function(e){var t=this.data,r=t.brandid,a=t.brandname,n=t.seriesid,i=t.seriesname,s=e.currentTarget.dataset,u=s.type,c=s.item;if(u&&"selectAll"===u){var l=getCurrentPages();return l[l.length-2].setData({selectedSpec:{specid:0}}),void wx.navigateBack()}var o={brandid:r,brandname:a,seriesname:i,specid:c.id,specname:c.name,specprice:c.price,seriesid:n},d=1;r&&(d=3);var p=getCurrentPages();p[p.length-d-1].setData({selectedSpec:o}),wx.navigateBack({delta:d})}),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectSpec/index.js'});require("publicPackage/pages/selectSpec/index.js");$gwx1_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_23 || [];
function gz$gwx1_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[12],[[7],[3,'rgba']],[[5],[[5],[[5],[[5],[1,255]],[1,255]],[1,255]],[1,0.01]]])
Z(z[0])
Z([3,'账号管理'])
Z([3,'appLogin'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_23=true;
var x=['./publicPackage/pages/set/accountManage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_23_1()
var lGE=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,lGE)
var aHE=_n('app-user-login')
_rz(z,aHE,'id',4,e,s,gg)
_(r,aHE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/set/accountManage/index.wxml'] = [$gwx1_XC_23, './publicPackage/pages/set/accountManage/index.wxml'];else __wxAppCode__['publicPackage/pages/set/accountManage/index.wxml'] = $gwx1_XC_23( './publicPackage/pages/set/accountManage/index.wxml' );
	;__wxRoute = "publicPackage/pages/set/accountManage/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/set/accountManage/index.js";define("publicPackage/pages/set/accountManage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=o(require("../../../../utils/debounce.js")),t=o(require("../../../../service/user.js")),n=o(require("../../../../utils/util.js"));function o(e){return e&&e.__esModule?e:{default:e}}Page({data:{},onLoad:function(e){},logOff:(0,e.default)((function(){wx.navigateTo({url:"/publicPackage/pages/set/logOff/index"})}),300),loginOut:(0,e.default)((function(){var e=this,o=this.selectComponent("#appLogin");wx.showModal({content:"是否退出登录",cancelColor:"#888",cancelText:"否",confirmText:"是",confirmColor:"#266bbf",success:function(a){a.confirm&&(t.default.loginout(),n.default.bindUserInfo(),e.setData({userInfo:{userid:0,avatar:"",nickname:""},userScoreTotal:0},(function(){o.updateUserInfo(),wx.switchTab({url:"/pages/home/index"})})))}}),getApp().ah_stat().Event.stat("evt","click","owner_page_module_click",{module:11})}),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/set/accountManage/index.js'});require("publicPackage/pages/set/accountManage/index.js");$gwx1_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_24 || [];
function gz$gwx1_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[12],[[7],[3,'rgba']],[[5],[[5],[[5],[[5],[1,255]],[1,255]],[1,255]],[1,0.01]]])
Z(z[0])
Z([3,'设置'])
Z([[7],[3,'userid']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_24=true;
var x=['./publicPackage/pages/set/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_24_1()
var bKE=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,bKE)
var eJE=_v()
_(r,eJE)
if(_oz(z,4,e,s,gg)){eJE.wxVkey=1
}
eJE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/set/index/index.wxml'] = [$gwx1_XC_24, './publicPackage/pages/set/index/index.wxml'];else __wxAppCode__['publicPackage/pages/set/index/index.wxml'] = $gwx1_XC_24( './publicPackage/pages/set/index/index.wxml' );
	;__wxRoute = "publicPackage/pages/set/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/set/index/index.js";define("publicPackage/pages/set/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=t(require("../../../../utils/debounce.js")),a=t(require("../../../../service/user.js"));function t(e){return e&&e.__esModule?e:{default:e}}Page({data:{userid:0},onLoad:function(e){var t=a.default.getUser();t&&this.setData({userid:t.userid})},accountManage:(0,e.default)((function(){wx.navigateTo({url:"/publicPackage/pages/set/accountManage/index"})}),300),privacySetting:(0,e.default)((function(){wx.navigateTo({url:"/publicPackage/pages/set/privacySetting/index"})}),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/set/index/index.js'});require("publicPackage/pages/set/index/index.js");$gwx1_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_25 || [];
function gz$gwx1_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'注销'])
Z([3,'center'])
Z([[7],[3,'isPopup']])
Z([3,'appLogin'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_25=true;
var x=['./publicPackage/pages/set/logOff/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_25_1()
var xME=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,xME)
var oNE=_mz(z,'pop-up',['position',3,'show',1],[],e,s,gg)
_(r,oNE)
var fOE=_n('app-user-login')
_rz(z,fOE,'id',5,e,s,gg)
_(r,fOE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/set/logOff/index.wxml'] = [$gwx1_XC_25, './publicPackage/pages/set/logOff/index.wxml'];else __wxAppCode__['publicPackage/pages/set/logOff/index.wxml'] = $gwx1_XC_25( './publicPackage/pages/set/logOff/index.wxml' );
	;__wxRoute = "publicPackage/pages/set/logOff/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/set/logOff/index.js";define("publicPackage/pages/set/logOff/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("../../../../utils/debounce.js")),o=r(require("../../../../utils/cache/cacheutil")),n=r(require("../../../../requests/request")),s=r(require("../../../../service/user.js")),i=r(require("../../../../utils/util.js"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{isconfirmlogOff:!1,encodePhone:"",submitCode:"",focusStatusBottom:0,codeCountNumber:60,isPopup:!1,userInfo:{}},onLoad:function(){this.getBaseInfo()},onHide:function(){this.manualHideKeyboard()},getBaseInfo:function(){var a=this;return t(e().mark((function t(){var n,i,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n="",i=s.default.getUser(),e.prev=2,e.next=5,o.default.get(o.default.USERPHONE);case 5:(r=e.sent)&&(n=r.replace(/^(\d{3})\d{4}(\d{4})$/,"$1****$2")),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(2),console.error(e.t0);case 12:a.setData({encodePhone:n,userInfo:i});case 13:case"end":return e.stop()}}),t,null,[[2,9]])})))()},getCodeClick:(0,a.default)(t(e().mark((function t(){var a,o,s,i,r=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data,o=a.codeCountNumber,s=a.userInfo,60===o){e.next=4;break}return console.error("codeCountNumber is not 60(正在倒计时中)"),e.abrupt("return");case 4:return e.prev=4,e.next=7,n.default.getWirteoffMobileCodenew({data:{_appid:"miniprogram",au:s?s.session:0}});case 7:0==(i=e.sent).returncode?this.setData({codeCountNumber:60},(function(){wx.showToast({icon:"none",title:"验证码已发送到手机"}),r.countDownFunc()})):wx.showToast({icon:"none",title:i.message}),e.next=15;break;case 11:e.prev=11,e.t0=e.catch(4),console.log(e.t0),wx.showToast({icon:"none",title:"获取验证码失败"});case 15:case"end":return e.stop()}}),t,this,[[4,11]])})))),countDownFunc:function(){var e=this,t=this.data.codeCountNumber;this.__countTimer&&clearTimeout(this.__countTimer),t?this.__countTimer=setTimeout((function(){e.setData({codeCountNumber:t-1},(function(){e.countDownFunc()}))}),1e3):this.setData({codeCountNumber:60})},cinSubmitInfo:function(e){6==e.detail.cursor?this.setData({isdisabled:!0}):this.setData({isdisabled:!1})},focusClick:function(e){var t=e.currentTarget.dataset.value,a=e.detail.height-(this.data.safeArea||this.data._tabbarHeight<=0?0:this.data._tabbarHeight);this.setData({focusStatusBottom:a,isFormCodeFocus:"submitCode"===t})},blurClick:function(e){var t=e.currentTarget.dataset.value,a=e.detail.value;"submitCode"===t&&(this.data.submitCode=a,this.setData({submitCode:a,isFormCodeFocus:!1,focusStatusBottom:0}))},manualHideKeyboard:function(){this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},handleStep:(0,a.default)((function(){this.setData({isconfirmlogOff:!0})}),300),confirmClick:(0,a.default)((function(){this.manualHideKeyboard(),this.setData({isPopup:!0})}),300),cancelPopup:(0,a.default)((function(){this.setData({isPopup:!1})}),300),handleConfirm:(0,a.default)(t(e().mark((function t(){var a,o,r,u,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=this.data,o=a.userInfo,r=a.submitCode,u=this.selectComponent("#appLogin"),e.prev=2,e.next=5,n.default.postWriteOffnew({data:{_appid:"miniprogram",au:o?o.session:0,validCode:r}});case 5:if(!(c=e.sent).returncode){e.next=9;break}throw this.setData({isPopup:!1},(function(){wx.showToast({title:c.message,icon:"none"})})),c;case 9:s.default.loginout(),i.default.bindUserInfo(),this.setData({isPopup:!1,userInfo:{userid:0,avatar:"",nickname:""},userScoreTotal:0},(function(){u.updateUserInfo(),wx.switchTab({url:"/pages/home/index"})})),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(2),console.log(e.t0);case 17:case"end":return e.stop()}}),t,this,[[2,14]])}))),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/set/logOff/index.js'});require("publicPackage/pages/set/logOff/index.js");$gwx1_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_26 || [];
function gz$gwx1_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[12],[[7],[3,'rgba']],[[5],[[5],[[5],[[5],[1,255]],[1,255]],[1,255]],[1,0.01]]])
Z(z[0])
Z([3,'隐私设置'])
Z([3,'changeSwitch'])
Z([[7],[3,'pushCheck']])
Z([3,'#0088FF'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_26=true;
var x=['./publicPackage/pages/set/privacySetting/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_26_1()
var hQE=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,hQE)
var oRE=_mz(z,'auto-switch',['bind:check',4,'checked',1,'checkedcolor',2],[],e,s,gg)
_(r,oRE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/set/privacySetting/index.wxml'] = [$gwx1_XC_26, './publicPackage/pages/set/privacySetting/index.wxml'];else __wxAppCode__['publicPackage/pages/set/privacySetting/index.wxml'] = $gwx1_XC_26( './publicPackage/pages/set/privacySetting/index.wxml' );
	;__wxRoute = "publicPackage/pages/set/privacySetting/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/set/privacySetting/index.js";define("publicPackage/pages/set/privacySetting/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=c(require("../../../../utils/debounce.js")),r=c(require("../../../../service/getSetting.js")),o=c(require("../../../../requests/request.js"));function c(e){return e&&e.__esModule?e:{default:e}}Page({data:{pushCheck:!0},onLoad:function(e){this.getPushInfo()},getPushInfo:function(){var e=this;return n(t().mark((function n(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,r.default)();case 2:a=t.sent,e.setData({pushCheck:1==a});case 4:case"end":return t.stop()}}),n)})))()},changeSwitch:(e=n(t().mark((function e(n){var a,r;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.detail?1:0,e.prev=1,r={_appid:"wxcar",openId:getApp().globalData.openid,name:"PersonalizedRec",value:a},e.next=5,o.default.postSettings({data:r});case 5:0==e.sent.returncode&&this.setData({pushCheck:n.detail},(function(){getApp().globalData.orientSetting=a,wx.showModal({content:"重新启动汽车之家后生效",showCancel:!1,confirmText:"确认",success:function(e){e.confirm&&wx.restartMiniProgram({path:"/pages/home/index"})}})})),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(1),console.log("设置用户个性化",e.t0);case 12:case"end":return e.stop()}}),e,this,[[1,9]])}))),function(t){return e.apply(this,arguments)}),handlePrivacy:(0,a.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://comm.app.autohome.com.cn/baseservice/privacypolicy/protocols?a=2&showrecall=0"))})}),300),algorithm:(0,a.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://quickapp-h5.autohome.com.cn/algorithmic-rule"))})}),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/set/privacySetting/index.js'});require("publicPackage/pages/set/privacySetting/index.js");$gwx1_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_27 || [];
function gz$gwx1_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([3,'#FFFFFF'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_27=true;
var x=['./publicPackage/pages/share-middle/zhuli/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_27_1()
var oTE=_mz(z,'app-navigation',['back',-1,'home',-1,'background',0,'color',1],[],e,s,gg)
_(r,oTE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/share-middle/zhuli/index.wxml'] = [$gwx1_XC_27, './publicPackage/pages/share-middle/zhuli/index.wxml'];else __wxAppCode__['publicPackage/pages/share-middle/zhuli/index.wxml'] = $gwx1_XC_27( './publicPackage/pages/share-middle/zhuli/index.wxml' );
	;__wxRoute = "publicPackage/pages/share-middle/zhuli/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/share-middle/zhuli/index.js";define("publicPackage/pages/share-middle/zhuli/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({previewPosterClick:function(){var e=this.options.posterurl;wx.previewImage({urls:[decodeURIComponent(e)]})},onShareAppMessage:function(){var e=this.options,t=e.sharetitle,i=e.shareimage,a=e.shareurl;return t&&i&&a?{title:decodeURIComponent(t)||"汽车之家",imageUrl:decodeURIComponent(i)||"",path:"/package/pages/h5/index/index?needlogin=true&url=".concat(a,"&sharetitle=").concat(t,"&shareimage=").concat(i)}:{title:"汽车之家",imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_tuijian_icon.jpg",path:"/pages/home/index"}}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/share-middle/zhuli/index.js'});require("publicPackage/pages/share-middle/zhuli/index.js");