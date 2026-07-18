var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/ubb_often_buy/components/ubb_often_buy',{"component":true,"usingComponents":{"ubb-often-buy":"plugin://wxa5bf5ee667d91626/ubb-often-buy"}});	var __wxAppConsole__ = console;definePlugin("plugin://wxa5bf5ee667d91626", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram, WXWebAssembly, __wxCodeSpace__) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wxa5bf5ee667d91626=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wxa5bf5ee667d91626:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(typeof o==="string"||typeof o==="boolean"||typeof o==="number") return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(Object.prototype.hasOwnProperty.call(o,k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&typeof o==="function"){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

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
var z=__WXML_GLOBAL__.ops_set.$gwx_wxa5bf5ee667d91626 || [];
function gz$gwx_wxa5bf5ee667d91626_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_1)return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_1
__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[6],[[7],[3,'feedItem']],[3,'feedType']],[1,'1']])
Z([3,'handleProductClick'])
Z([3,'ubb-feed-prod-card'])
Z([[6],[[7],[3,'feedDataDetail']],[3,'returnBeanNum']])
Z([3,'ubb-feed-card-bottom'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'feedDataDetail']],[3,'attrMap']],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'attrMap']],[3,'goodsLabel']]],[[6],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'attrMap']],[3,'goodsLabel']],[3,'url']]])
Z([[2,'&&'],[[6],[[7],[3,'feedDataDetail']],[3,'tags']],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'tags']],[3,'length']]])
Z([3,'tagItem'])
Z([[6],[[7],[3,'feedDataDetail']],[3,'tags']])
Z([3,'index'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'tagItem']],[3,'type']],[1,'first-gift']],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'feedItem']],[3,'styleType']],[1,5]],[[2,'=='],[[6],[[7],[3,'feedItem']],[3,'styleType']],[1,6]]],[[2,'=='],[[6],[[7],[3,'feedItem']],[3,'styleType']],[1,7]]]])
Z([[6],[[7],[3,'tagItem']],[3,'icon']])
Z([[6],[[7],[3,'feedDataDetail']],[3,'subsidyPrice']])
Z([3,'ubb-feed-card-money'])
Z([[6],[[7],[3,'feedDataDetail']],[3,'deductionPrice']])
Z([[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[7],[3,'feedDataDetail']],[3,'deductionPrice']]],[1,'split']]],[1,1]])
Z([[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'handPrice']])
Z([[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'handPrice']]],[1,'split']]],[1,1]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'jdPrice']],[[2,'!'],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'identityPrice']]]])
Z([[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'jdPrice']]],[1,'split']]],[1,1]])
Z([[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'identityPrice']])
Z([[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'identityPrice']]],[1,'split']]],[1,1]])
Z([[6],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'attrMap']],[3,'identityPrice']],[3,'url']])
Z([[6],[[7],[3,'feedDataDetail']],[3,'reBeanTimes']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_1);return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_1
}
function gz$gwx_wxa5bf5ee667d91626_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_2)return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_2
__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>='],[[7],[3,'listLen']],[1,10]])
Z([3,'ub-feed-container'])
Z([3,'product0'])
Z([[7],[3,'leftList']])
Z([3,'index'])
Z([[7],[3,'productDetailPath']])
Z([[7],[3,'product0']])
Z([[7],[3,'unionMidPath']])
Z([3,'product1'])
Z([[7],[3,'rightList']])
Z(z[4])
Z(z[5])
Z([[7],[3,'product1']])
Z(z[7])
Z([3,'ub-feed-bottom'])
Z([[7],[3,'showLoading']])
Z([[2,'!'],[[7],[3,'hasNext']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_2);return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_2
}
function gz$gwx_wxa5bf5ee667d91626_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_3)return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_3
__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'dialogTips']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_3);return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_3
}
function gz$gwx_wxa5bf5ee667d91626_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_4)return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_4
__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'ubb-often-buy-product-item '],[[2,'?:'],[[2,'==='],[[7],[3,'productNum']],[1,3]],[1,'ubb-often-buy-product-item-3'],[1,'']]])
Z([a,[3,'ubb-often-buy-product-rights '],[[2,'?:'],[[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'priceAmount']],[1,'ubb-often-buy-product-rights-red'],[1,'']]])
Z([[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'priceAmount']])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'priceAmount']]],[[2,'>'],[[6],[[7],[3,'promoTagDetArr']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'priceAmount']]],[[2,'==='],[[6],[[7],[3,'promoTagDetArr']],[3,'length']],[1,0]]],[[2,'>'],[[6],[[7],[3,'promoTagArr']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'priceAmount']]],[[2,'==='],[[6],[[7],[3,'promoTagDetArr']],[3,'length']],[1,0]]],[[2,'==='],[[6],[[7],[3,'promoTagArr']],[3,'length']],[1,0]]],[[6],[[7],[3,'productData']],[3,'goodRate']]])
Z([[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'jdPrice']])
Z([[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'handPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_4);return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_4
}
function gz$gwx_wxa5bf5ee667d91626_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_5)return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_5
__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'>'],[[7],[3,'listLen']],[1,3]],[[7],[3,'isShow']]])
Z([3,'ubb-often-buy-container'])
Z([[2,'?:'],[[6],[[7],[3,'floorData']],[3,'bgLink']],[[2,'+'],[[2,'+'],[1,'background-image: url('],[[6],[[7],[3,'floorData']],[3,'bgLink']]],[1,')']],[1,'']])
Z([3,'product'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,10]])
Z([3,'handleProductClick'])
Z([a,[3,'ubb-often-buy-item ubb-often-buy-item-'],[[6],[[7],[3,'product']],[3,'sku']]])
Z([[7],[3,'product']])
Z([[7],[3,'businessId']])
Z([[7],[3,'productDetailPath']])
Z([[7],[3,'floorData']])
Z(z[9])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([[7],[3,'reportManager']])
Z([[7],[3,'showCloseDialog']])
Z([3,'handleShowCloseDialog'])
Z([3,'handleHideFloor'])
Z(z[10])
Z(z[12])
Z([[7],[3,'dialogTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_5);return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_5
}
__WXML_GLOBAL__.ops_set.$gwx_wxa5bf5ee667d91626=z;
__WXML_GLOBAL__.ops_init.$gwx_wxa5bf5ee667d91626=true;
var nv_require=function(){var nnm={"p_./utils/format.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./components/ubb-feed/components/productItem/product-item.wxml']={};
f_['./components/ubb-feed/components/productItem/product-item.wxml']['wxs'] =f_['./utils/format.wxs'] || nv_require("p_./utils/format.wxs");
f_['./components/ubb-feed/components/productItem/product-item.wxml']['wxs']();

f_['./utils/format.wxs'] = nv_require("p_./utils/format.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_formatValue(nv_value,nv_type){if (typeof nv_value === 'string'){if (nv_value.nv_match('¥')){var nv_reg = nv_getRegExp('¥','g');nv_value = nv_value.nv_replace(nv_reg,'')}};var nv_result = nv_value;switch(nv_type){case 'price':nv_result = Number(nv_value);if (nv_result < 10000){nv_result = nv_result.nv_toFixed(2)} else {nv_result = (nv_result / 10000).nv_toFixed(1) + '万'};break;case 'sold':nv_result = Number(nv_value);if (nv_result >= 10000){nv_result = (nv_result / 10000).nv_toFixed(1) + '万'};break;case 'commission':nv_result = Number(nv_value);if (nv_result < 10){nv_result = nv_result.nv_toFixed(2)} else if (nv_result >= 10 && nv_result < 100){nv_result = nv_result.nv_toFixed(1)} else if (nv_result >= 100 && nv_result < 1000){nv_result = Math.nv_floor(nv_result)} else {return('999+')};break;case 'coupon':nv_result = Number(nv_value / 100);break;case 'split':nv_result = ('' + nv_result).nv_split('.');break;};return(nv_result)};nv_module.nv_exports = ({nv_formatValue:nv_formatValue,});return nv_module.nv_exports;}

var x=['./components/ubb-feed/components/productItem/product-item.wxml','./components/ubb-feed/ubb-feed.wxml','./components/ubb-often-buy/components/closeDialog/close-dialog.wxml','./components/ubb-often-buy/components/productItem/product-item.wxml','./components/ubb-often-buy/ubb-often-buy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wxa5bf5ee667d91626_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
var oJ=_v()
_(hG,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_v()
_(eN,oP)
if(_oz(z,10,tM,aL,gg)){oP.wxVkey=1
}
else{oP.wxVkey=2
var xQ=_v()
_(oP,xQ)
if(_oz(z,11,tM,aL,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
}
oP.wxXCkey=1
return eN
}
oJ.wxXCkey=2
_2z(z,8,lK,e,s,gg,oJ,'tagItem','index','index')
}
var oH=_v()
_(fE,oH)
if(_oz(z,12,e,s,gg)){oH.wxVkey=1
}
var oR=_n('view')
_rz(z,oR,'class',13,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,14,e,s,gg)){fS.wxVkey=1
var cT=_v()
_(fS,cT)
if(_oz(z,15,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
}
else if(_oz(z,16,e,s,gg)){fS.wxVkey=2
var hU=_v()
_(fS,hU)
if(_oz(z,17,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
}
else{fS.wxVkey=3
var oV=_v()
_(fS,oV)
if(_oz(z,18,e,s,gg)){oV.wxVkey=1
var oX=_v()
_(oV,oX)
if(_oz(z,19,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
}
var cW=_v()
_(fS,cW)
if(_oz(z,20,e,s,gg)){cW.wxVkey=1
var lY=_v()
_(cW,lY)
if(_oz(z,21,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(cW,aZ)
if(_oz(z,22,e,s,gg)){aZ.wxVkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
}
fS.wxXCkey=1
_(fE,oR)
var cI=_v()
_(fE,cI)
if(_oz(z,23,e,s,gg)){cI.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(xC,fE)
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wxa5bf5ee667d91626_2()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var b3=_n('view')
var o4=_n('view')
_rz(z,o4,'class',1,e,s,gg)
var x5=_v()
_(o4,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_mz(z,'product-item',['detailPath',5,'feedData',1,'unionPath',2],[],c8,f7,gg)
_(h9,cAB)
return h9
}
x5.wxXCkey=4
_2z(z,3,o6,e,s,gg,x5,'product0','index','index')
var oBB=_v()
_(o4,oBB)
var lCB=function(tEB,aDB,eFB,gg){
var oHB=_mz(z,'product-item',['detailPath',11,'feedData',1,'unionPath',2],[],tEB,aDB,gg)
_(eFB,oHB)
return eFB
}
oBB.wxXCkey=4
_2z(z,9,lCB,e,s,gg,oBB,'product1','index','index')
_(b3,o4)
var xIB=_n('view')
_rz(z,xIB,'class',14,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,15,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,16,e,s,gg)){fKB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
_(b3,xIB)
_(e2,b3)
}
e2.wxXCkey=1
e2.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_wxa5bf5ee667d91626_3()
var hMB=_v()
_(r,hMB)
if(_oz(z,0,e,s,gg)){hMB.wxVkey=1
}
hMB.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_wxa5bf5ee667d91626_4()
var cOB=_n('view')
_rz(z,cOB,'class',0,e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',1,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,2,e,s,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,3,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(lQB,eTB)
if(_oz(z,4,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(lQB,bUB)
if(_oz(z,5,e,s,gg)){bUB.wxVkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
_(cOB,lQB)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,6,e,s,gg)){oPB.wxVkey=1
var oVB=_v()
_(oPB,oVB)
if(_oz(z,7,e,s,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
}
oPB.wxXCkey=1
_(r,cOB)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_wxa5bf5ee667d91626_5()
var oXB=_v()
_(r,oXB)
if(_oz(z,0,e,s,gg)){oXB.wxVkey=1
var fYB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var h1B=_v()
_(fYB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_v()
_(l5B,t7B)
if(_oz(z,6,o4B,c3B,gg)){t7B.wxVkey=1
var e8B=_mz(z,'view',['bindtap',7,'class',1,'data-item',2],[],o4B,c3B,gg)
var b9B=_mz(z,'product-item',['biz',10,'detailPath',1,'floorData',2,'productItemData',3,'productListLen',4,'reportManager',5],[],o4B,c3B,gg)
_(e8B,b9B)
_(t7B,e8B)
}
t7B.wxXCkey=1
t7B.wxXCkey=3
return l5B
}
h1B.wxXCkey=4
_2z(z,4,o2B,e,s,gg,h1B,'product','index','index')
var cZB=_v()
_(fYB,cZB)
if(_oz(z,16,e,s,gg)){cZB.wxVkey=1
var o0B=_mz(z,'close-dialog',['bind:toHideDialog',17,'bind:toHideFloor',1,'biz',2,'floorData',3,'tips',4],[],e,s,gg)
_(cZB,o0B)
}
cZB.wxXCkey=1
cZB.wxXCkey=3
_(oXB,fYB)
}
oXB.wxXCkey=1
oXB.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}

				global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-feed/components/productItem/product-item.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-feed/components/productItem/product-item.wxml'] = [$gwx_wxa5bf5ee667d91626, './components/ubb-feed/components/productItem/product-item.wxml' ];else global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-feed/components/productItem/product-item.wxml'] = $gwx_wxa5bf5ee667d91626( './components/ubb-feed/components/productItem/product-item.wxml' );
		global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-feed/ubb-feed.json'] = {"component":true,"usingComponents":{"product-item":"./components/productItem/product-item"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-feed/ubb-feed.wxml'] = [$gwx_wxa5bf5ee667d91626, './components/ubb-feed/ubb-feed.wxml' ];else global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-feed/ubb-feed.wxml'] = $gwx_wxa5bf5ee667d91626( './components/ubb-feed/ubb-feed.wxml' );
		global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/closeDialog/close-dialog.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/closeDialog/close-dialog.wxml'] = [$gwx_wxa5bf5ee667d91626, './components/ubb-often-buy/components/closeDialog/close-dialog.wxml' ];else global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/closeDialog/close-dialog.wxml'] = $gwx_wxa5bf5ee667d91626( './components/ubb-often-buy/components/closeDialog/close-dialog.wxml' );
		global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/productItem/product-item.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/productItem/product-item.wxml'] = [$gwx_wxa5bf5ee667d91626, './components/ubb-often-buy/components/productItem/product-item.wxml' ];else global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/productItem/product-item.wxml'] = $gwx_wxa5bf5ee667d91626( './components/ubb-often-buy/components/productItem/product-item.wxml' );
		global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/ubb-often-buy.json'] = {"component":true,"usingComponents":{"product-item":"./components/productItem/product-item","close-dialog":"./components/closeDialog/close-dialog"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/ubb-often-buy.wxml'] = [$gwx_wxa5bf5ee667d91626, './components/ubb-often-buy/ubb-often-buy.wxml' ];else global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/ubb-often-buy.wxml'] = $gwx_wxa5bf5ee667d91626( './components/ubb-often-buy/ubb-often-buy.wxml' );
		global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/package-lock.json'] = {"name":"plugin","version":"1.0.0","lockfileVersion":1,"requires":true,"dependencies":{"@legos/js-security-jdxcx":{"version":"0.1.19","resolved":"http://registry.m.jd.com/@legos/js-security-jdxcx/download/@legos/js-security-jdxcx-0.1.19.tgz","integrity":"sha1-YuLkYqXMxSLIVQ416qZpPvt3MDQ\x3d"}}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/package-lock.wxml'] = [$gwx_wxa5bf5ee667d91626, './package-lock.wxml' ];else global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/package-lock.wxml'] = $gwx_wxa5bf5ee667d91626( './package-lock.wxml' );
		global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/package.json'] = {"name":"plugin","version":"1.0.0","description":"","main":"index.js","scripts":{"test":"echo \"Error: no test specified\" \x26\x26 exit 1"},"keywords":[],"author":"","license":"ISC","dependencies":{"@legos/js-security-jdxcx":"^0.1.19"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/package.wxml'] = [$gwx_wxa5bf5ee667d91626, './package.wxml' ];else global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/package.wxml'] = $gwx_wxa5bf5ee667d91626( './package.wxml' );
		global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/plugin.json'] = {"publicComponents":{"ubb-feed":"components/ubb-feed/ubb-feed","ubb-often-buy":"components/ubb-often-buy/ubb-often-buy"},"pages":{"ubb-feed-page":"components/ubb-feed/ubb-feed"},"main":"index.js"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/plugin.wxml'] = [$gwx_wxa5bf5ee667d91626, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wxa5bf5ee667d91626/plugin.wxml'] = $gwx_wxa5bf5ee667d91626( './plugin.wxml' );
	
				define("@babel/runtime/helpers/Arrayincludes.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(r,e){if(null==this)throw new TypeError('"this" is null or not defined');var t=Object(this),n=t.length>>>0;if(0==n)return!1;for(var i,o,a=0|e,u=Math.max(0<=a?a:n-Math.abs(a),0);u<n;){if((i=t[u])===(o=r)||"number"==typeof i&&"number"==typeof o&&isNaN(i)&&isNaN(o))return!0;u++}return!1}}); 
 			}); 
		define("@babel/runtime/helpers/arrayLikeToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _arrayLikeToArray(r,a){(null==a||a>r.length)&&(a=r.length);for(var e=0,n=new Array(a);e<a;e++)n[e]=r[e];return n}module.exports=_arrayLikeToArray; 
 			}); 
		define("@babel/runtime/helpers/asyncToGenerator.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function asyncGeneratorStep(n,e,r,t,o,a,c){try{var i=n[a](c),u=i.value}catch(n){return void r(n)}i.done?e(u):Promise.resolve(u).then(t,o)}function _asyncToGenerator(n){return function(){var e=this,r=arguments;return new Promise((function(t,o){var a=n.apply(e,r);function c(n){asyncGeneratorStep(a,t,o,c,i,"next",n)}function i(n){asyncGeneratorStep(a,t,o,c,i,"throw",n)}c(void 0)}))}}module.exports=_asyncToGenerator; 
 			}); 
		define("@babel/runtime/helpers/classCallCheck.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _classCallCheck(a,l){if(!(a instanceof l))throw new TypeError("Cannot call a class as a function")}module.exports=_classCallCheck; 
 			}); 
		define("@babel/runtime/helpers/createClass.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var toPropertyKey=require("./toPropertyKey");function _defineProperties(e,r){for(var t=0;t<r.length;t++){var o=r[t];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,toPropertyKey(o.key),o)}}function _createClass(e,r,t){return r&&_defineProperties(e.prototype,r),t&&_defineProperties(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}module.exports=_createClass; 
 			}); 
		define("@babel/runtime/helpers/createForOfIteratorHelper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var unsupportedIterableToArray=require("./unsupportedIterableToArray");function _createForOfIteratorHelper(r,e){var t="undefined"!=typeof Symbol&&r[Symbol.iterator]||r["@@iterator"];if(!t){if(Array.isArray(r)||(t=unsupportedIterableToArray(r))||e&&r&&"number"==typeof r.length){t&&(r=t);var n=0,o=function(){};return{s:o,n:function(){return n>=r.length?{done:!0}:{done:!1,value:r[n++]}},e:function(r){throw r},f:o}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var a,u=!0,i=!1;return{s:function(){t=t.call(r)},n:function(){var r=t.next();return u=r.done,r},e:function(r){i=!0,a=r},f:function(){try{u||null==t.return||t.return()}finally{if(i)throw a}}}}module.exports=_createForOfIteratorHelper; 
 			}); 
		define("@babel/runtime/helpers/defineProperty.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var toPropertyKey=require("./toPropertyKey");function _defineProperty(e,r,t){return(r=toPropertyKey(r))in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}module.exports=_defineProperty; 
 			}); 
		define("@babel/runtime/helpers/objectSpread2.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var defineProperty=require("./defineProperty");function ownKeys(e,r){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);r&&(o=o.filter((function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable}))),t.push.apply(t,o)}return t}function _objectSpread2(e){for(var r=1;r<arguments.length;r++){var t=null!=arguments[r]?arguments[r]:{};r%2?ownKeys(Object(t),!0).forEach((function(r){defineProperty(e,r,t[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):ownKeys(Object(t)).forEach((function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))}))}return e}module.exports=_objectSpread2; 
 			}); 
		define("@babel/runtime/helpers/regeneratorRuntime.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var t=require("./typeof");function r(){module.exports=r=function(){return e},module.exports.__esModule=!0,module.exports.default=module.exports;var e={},n=Object.prototype,o=n.hasOwnProperty,i=Object.defineProperty||function(t,r,e){t[r]=e.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",l=a.toStringTag||"@@toStringTag";function h(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{h({},"")}catch(t){h=function(t,r,e){return t[r]=e}}function f(t,r,e,n){var o=r&&r.prototype instanceof d?r:d,a=Object.create(o.prototype),c=new k(n||[]);return i(a,"_invoke",{value:E(t,e,c)}),a}function s(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}e.wrap=f;var p={};function d(){}function v(){}function y(){}var g={};h(g,c,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(G([])));w&&w!==n&&o.call(w,c)&&(g=w);var x=y.prototype=d.prototype=Object.create(g);function L(t){["next","throw","return"].forEach((function(r){h(t,r,(function(t){return this._invoke(r,t)}))}))}function b(r,e){function n(i,a,c,u){var l=s(r[i],r,a);if("throw"!==l.type){var h=l.arg,f=h.value;return f&&"object"==t(f)&&o.call(f,"__await")?e.resolve(f.__await).then((function(t){n("next",t,c,u)}),(function(t){n("throw",t,c,u)})):e.resolve(f).then((function(t){h.value=t,c(h)}),(function(t){return n("throw",t,c,u)}))}u(l.arg)}var a;i(this,"_invoke",{value:function(t,r){function o(){return new e((function(e,o){n(t,r,e,o)}))}return a=a?a.then(o,o):o()}})}function E(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return N()}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=_(a,e);if(c){if(c===p)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var u=s(t,r,e);if("normal"===u.type){if(n=e.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(n="completed",e.method="throw",e.arg=u.arg)}}}function _(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,_(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=s(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function O(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function j(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function k(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(O,this),this.reset(!0)}function G(t){if(t){var r=t[c];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(o.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=void 0,r.done=!0,r};return n.next=n}}return{next:N}}function N(){return{value:void 0,done:!0}}return v.prototype=y,i(x,"constructor",{value:y,configurable:!0}),i(y,"constructor",{value:v,configurable:!0}),v.displayName=h(y,l,"GeneratorFunction"),e.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===v||"GeneratorFunction"===(r.displayName||r.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,h(t,l,"GeneratorFunction")),t.prototype=Object.create(x),t},e.awrap=function(t){return{__await:t}},L(b.prototype),h(b.prototype,u,(function(){return this})),e.AsyncIterator=b,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new b(f(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},L(x),h(x,l,"Generator"),h(x,c,(function(){return this})),h(x,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=G,k.prototype={constructor:k,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(j),!t)for(var r in this)"t"===r.charAt(0)&&o.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function e(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var n=this.tryEntries.length-1;n>=0;--n){var i=this.tryEntries[n],a=i.completion;if("root"===i.tryLoc)return e("end");if(i.tryLoc<=this.prev){var c=o.call(i,"catchLoc"),u=o.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return e(i.catchLoc,!0);if(this.prev<i.finallyLoc)return e(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return e(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return e(i.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&o.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),j(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;j(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:G(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},e}module.exports=r,module.exports.__esModule=!0,module.exports.default=module.exports;
 
 			}); 
		define("@babel/runtime/helpers/toPrimitive.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var _typeof=require("./typeof");function _toPrimitive(r,t){if("object"!==_typeof(r)||null===r)return r;var e=r[Symbol.toPrimitive];if(void 0!==e){var i=e.call(r,t||"default");if("object"!==_typeof(i))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(r)}module.exports=_toPrimitive; 
 			}); 
		define("@babel/runtime/helpers/toPropertyKey.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var _typeof=require("./typeof"),toPrimitive=require("./toPrimitive");function _toPropertyKey(r){var t=toPrimitive(r,"string");return"symbol"===_typeof(t)?t:String(t)}module.exports=_toPropertyKey; 
 			}); 
		define("@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
function _typeof(o){return module.exports=_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			}); 
		define("@babel/runtime/helpers/unsupportedIterableToArray.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var arrayLikeToArray=require("./arrayLikeToArray");function _unsupportedIterableToArray(r,e){if(r){if("string"==typeof r)return arrayLikeToArray(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);return"Object"===t&&r.constructor&&(t=r.constructor.name),"Map"===t||"Set"===t?Array.from(r):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?arrayLikeToArray(r,e):void 0}}module.exports=_unsupportedIterableToArray; 
 			}); 
		define("index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

module.exports = {
  setAuthentication: function setAuthentication(loginParams) {
    // loginParams
    //同步登录态到插件
    for (var v in loginParams) {
      wx.setStorageSync(v, loginParams[v]);
    }
  },
  setSiteId: function setSiteId(siteId) {
    //  设置埋点上报自定义siteId
    wx.setStorageSync('siteId', siteId);
  }
}; 
 			}); 
		define("miniprogram_npm/@legos/js-security-jdxcx/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
require("../../../@babel/runtime/helpers/Arrayincludes");
var _classCallCheck2 = require("../../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../../@babel/runtime/helpers/createClass");
var _createForOfIteratorHelper2 = require("../../../@babel/runtime/helpers/createForOfIteratorHelper");
var _typeof2 = require("../../../@babel/runtime/helpers/typeof");
var t = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};
function e(t) {
  if (t.__esModule) return t;
  var e = Object.defineProperty({}, "__esModule", {
    value: !0
  });
  return Object.keys(t).forEach(function (n) {
    var r = Object.getOwnPropertyDescriptor(t, n);
    Object.defineProperty(e, n, r.get ? r : {
      enumerable: !0,
      get: function get() {
        return t[n];
      }
    });
  }), e;
}
function n(t) {
  var e = {
    exports: {}
  };
  return t(e, e.exports), e.exports;
}
var r = e(Object.freeze({
    __proto__: null,
    default: {}
  })),
  a = n(function (e, n) {
    function a(t) {
      for (var e = "", n = 0; n < t.length;) {
        var r = t.charCodeAt(n++);
        e += r > 63 ? String.fromCharCode(42 ^ r) : 35 == r ? t.charAt(n++) : String.fromCharCode(r);
      }
      return e;
    }
    var s,
      o,
      c = [a("ZKXYO"), a("uOnK^K"), a("uNK^K"), a("IEDIK^"), a("uDnK^KhS^OY"), a("YCMhS^OY"), a("IEDIK^")],
      i = Function.prototype.call,
      u = [5, 34, 88, 25, 1, 89, 94, 59, 412, 68, 3, 65, 11, 20, 87, 0, 64, 87, 1, 25, 68, 68, 35, 88, 64, 58, 2, 87, 3, 25, 68, 88, 64, 40, 58, 4, 25, 58, 5, 41, 78, 4, 88, 85, 42, 88, 66, 23, 67, 0, 20, 39, 10, 414, 31, 31, 89, 54];
    function _h(t, e) {
      var n = f();
      return _h = function h(e, r) {
        var a = n[e -= 404];
        if (void 0 === _h.bJYPPR) {
          _h.tcxXkH = function (t) {
            for (var e, n, r = "", a = "", s = 0, o = 0; n = t.charAt(o++); ~n && (e = s % 4 ? 64 * e + n : n, s++ % 4) ? r += String.fromCharCode(255 & e >> (-2 * s & 6)) : 0) n = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);
            for (var c = 0, i = r.length; c < i; c++) a += "%" + ("00" + r.charCodeAt(c).toString(16)).slice(-2);
            return decodeURIComponent(a);
          }, t = arguments, _h.bJYPPR = !0;
        }
        var s = e + n[0].substring(0, 2),
          o = t[s];
        return o ? a = o : (a = _h.tcxXkH(a), t[s] = a), a;
      }, _h(t, e);
    }
    function f() {
      var t = ["AJa0DMzW", "mZyXntC4mNvns2fQsG", "mZqWodm1ngzPr2P6qG", "tMf0AxzLignYExb0BYbTB2r1BguGy291BgqGBM90igjLihvZzwqGDg8Gz2v0ihnLy3vYzsbYyw5KB20GBNvTyMvYlG", "mZe1nJm0ndb0z0TkDNG", "mti4nJK5odrAvxLYq2C", "otm3oduYBujqBMnl", "Dg9tDhjPBMC", "B2jQzwn0", "mtC3ode3ovHjsNDXyW", "m2fQtMPdqW", "nwvQuvrJzq", "otmWnJi2muHYsMXOqq", "mJfQC2Lkqvy", "twfSzM9YBwvKifvurI04igrHDge", "C3rYAw5N", "Aw5PDa"];
      return (f = function f() {
        return t;
      })();
    }
    !function (t, e) {
      for (var n = _h, r = t();;) try {
        if (926435 === parseInt(n(406)) / 1 + -parseInt(n(415)) / 2 * (parseInt(n(407)) / 3) + -parseInt(n(420)) / 4 * (parseInt(n(408)) / 5) + -parseInt(n(416)) / 6 * (-parseInt(n(410)) / 7) + parseInt(n(419)) / 8 + parseInt(n(409)) / 9 + -parseInt(n(418)) / 10) break;
        r.push(r.shift());
      } catch (t) {
        r.push(r.shift());
      }
    }(f), s = t, o = function o() {
      var e = e || function (n, a) {
        var s;
        if ("undefined" != typeof window && window.crypto && (s = window.crypto), !s && "undefined" != typeof window && window.msCrypto && (s = window.msCrypto), !s && void 0 !== t && t.crypto && (s = t.crypto), !s) try {
          s = r;
        } catch (t) {}
        var o = function o() {
            var t = _h;
            if (s) {
              if ("function" == typeof s.getRandomValues) try {
                return s.getRandomValues(new Uint32Array(1))[0];
              } catch (t) {}
              if ("function" == typeof s.randomBytes) try {
                return s.randomBytes(4).readInt32LE();
              } catch (t) {}
            }
            throw new Error(t(417));
          },
          f = Object.create || function () {
            function t() {}
            return function (e) {
              var n;
              return t.prototype = e, n = new t(), t.prototype = null, n;
            };
          }(),
          l = {},
          p = l.lib = {},
          g = p.Base = {
            extend: function extend(t) {
              var e = _h,
                n = f(this);
              return t && n.mixIn(t), (!n.hasOwnProperty(e(413)) || this.init === n.init) && (n.init = function () {
                n.$super.init.apply(this, arguments);
              }), n.init.prototype = n, n.$super = this, n;
            },
            create: function create() {
              var t = this.extend();
              return t.init.apply(t, arguments), t;
            },
            init: function init() {},
            mixIn: function mixIn(t) {
              var e = _h;
              for (var n in t) t.hasOwnProperty(n) && (this[n] = t[n]);
              t.hasOwnProperty(e(404)) && (this.toString = t.toString);
            },
            clone: function clone() {
              return this.init.prototype.extend(this);
            }
          },
          d = p.WordArray = g.extend({
            init: function init(t, e) {
              t = this.words = t || [], this.sigBytes = null != e ? e : 4 * t.length;
            },
            toString: function toString(t) {
              return (t || y).stringify(this);
            },
            concat: function concat(t) {
              var e = this.words,
                n = t.words,
                r = this.sigBytes,
                a = t.sigBytes;
              if (this.clamp(), r % 4) for (var s = 0; s < a; s++) {
                var o = n[s >>> 2] >>> 24 - s % 4 * 8 & 255;
                e[r + s >>> 2] |= o << 24 - (r + s) % 4 * 8;
              } else for (s = 0; s < a; s += 4) e[r + s >>> 2] = n[s >>> 2];
              return this.sigBytes += a, this;
            },
            clamp: function clamp() {
              var t = this.words,
                e = this.sigBytes;
              t[e >>> 2] &= 4294967295 << 32 - e % 4 * 8, t.length = n.ceil(e / 4);
            },
            clone: function clone() {
              var t = g.clone.call(this);
              return t.words = this.words.slice(0), t;
            },
            random: function random(t) {
              for (var e = [], n = 0; n < t; n += 4) e.push(o());
              return new d.init(e, t);
            }
          }),
          v = l.enc = {},
          y = v.Hex = {
            stringify: function stringify(t) {
              for (var e = t.words, n = t.sigBytes, r = [], a = 0; a < n; a++) {
                var s = e[a >>> 2] >>> 24 - a % 4 * 8 & 255;
                r.push((s >>> 4).toString(16)), r.push((15 & s).toString(16));
              }
              return r.join("");
            },
            parse: function parse(t) {
              for (var e = t.length, n = [], r = 0; r < e; r += 2) n[r >>> 3] |= parseInt(t.substr(r, 2), 16) << 24 - r % 8 * 4;
              return new d.init(n, e / 2);
            }
          };
        v.Utils = {
          toWordArray: function toWordArray(t) {
            for (var n = [], r = 0; r < t.length; r++) n[r >>> 2] |= t[r] << 24 - r % 4 * 8;
            return e.lib.WordArray.create(n, t.length);
          },
          fromWordArray: function fromWordArray(t) {
            for (var e = new Uint8Array(t.sigBytes), n = 0; n < t.sigBytes; n++) e[n] = t.words[n >>> 2] >>> 24 - n % 4 * 8 & 255;
            return e;
          }
        };
        var b = v.Latin1 = {
            stringify: function stringify(t) {
              for (var e = t.words, n = t.sigBytes, r = [], a = 0; a < n; a++) {
                var s = e[a >>> 2] >>> 24 - a % 4 * 8 & 255;
                r.push(String.fromCharCode(s));
              }
              return r.join("");
            },
            parse: function parse(t) {
              for (var e = t.length, n = [], r = 0; r < e; r++) n[r >>> 2] |= (255 & t.charCodeAt(r)) << 24 - r % 4 * 8;
              return new d.init(n, e);
            }
          },
          m = v.Utf8 = {
            stringify: function stringify(t) {
              var e = _h;
              try {
                return decodeURIComponent(escape(b.stringify(t)));
              } catch (t) {
                throw new Error(e(411));
              }
            },
            parse: function parse(t) {
              return b.parse(unescape(encodeURIComponent(t)));
            }
          },
          x = p.BufferedBlockAlgorithm = g.extend({
            reset: function reset() {
              this._data = new d.init(), this._nDataBytes = 0;
            },
            _append: function _append(t) {
              for (var e, n, r = i, a = u, s = [], o = 0;;) switch (a[o++]) {
                case 1:
                  s[s.length - 1] = _typeof2(s[s.length - 1]);
                  break;
                case 3:
                  n = s.pop(), s[s.length - 1] = s[s.length - 1] == n;
                  break;
                case 5:
                  s.push(_h);
                  break;
                case 20:
                  s.push(m);
                  break;
                case 25:
                  s.push(t);
                  break;
                case 34:
                  e = s[s.length - 1];
                  break;
                case 35:
                  t = s[s.length - 1];
                  break;
                case 40:
                  s.push(s[s.length - 1]);
                  break;
                case 41:
                  n = s.pop(), s[s.length - 1] += n;
                  break;
                case 58:
                  s[s.length - 1] = s[s.length - 1][c[a[o++]]];
                  break;
                case 59:
                  s.push(a[o++]);
                  break;
                case 64:
                  s.push(this);
                  break;
                case 65:
                  s[s.length - 1] ? (++o, --s.length) : o += a[o];
                  break;
                case 68:
                  null != s[s.length - 2] ? (s[s.length - 3] = r.call(s[s.length - 3], s[s.length - 2], s[s.length - 1]), s.length -= 2) : (n = s[s.length - 3], s[s.length - 3] = n(s[s.length - 1]), s.length -= 2);
                  break;
                case 78:
                  s[s.length - 2][c[a[o++]]] = s[s.length - 1], s[s.length - 2] = s[s.length - 1], s.length--;
                  break;
                case 85:
                  return;
                case 87:
                  s.push(s[s.length - 1]), s[s.length - 2] = s[s.length - 2][c[a[o++]]];
                  break;
                case 88:
                  s.pop();
                  break;
                case 89:
                  s.push(e);
                  break;
                case 94:
                  s.push(null);
              }
            },
            _process: function _process(t) {
              var e,
                r = this._data,
                a = r.words,
                s = r.sigBytes,
                o = this.blockSize,
                c = s / (4 * o),
                i = (c = t ? n.ceil(c) : n.max((0 | c) - this._minBufferSize, 0)) * o,
                u = n.min(4 * i, s);
              if (i) {
                for (var h = 0; h < i; h += o) this._doProcessBlock(a, h);
                e = a.splice(0, i), r.sigBytes -= u;
              }
              return new d.init(e, u);
            },
            _eData: function _eData(t) {
              for (var e, n, r = i, a = u, s = [], o = 44;;) switch (a[o++]) {
                case 10:
                  s.push(a[o++]);
                  break;
                case 20:
                  s.push(e);
                  break;
                case 23:
                  s.push(t);
                  break;
                case 31:
                  null != s[s.length - 2] ? (s[s.length - 3] = r.call(s[s.length - 3], s[s.length - 2], s[s.length - 1]), s.length -= 2) : (n = s[s.length - 3], s[s.length - 3] = n(s[s.length - 1]), s.length -= 2);
                  break;
                case 39:
                  s.push(null);
                  break;
                case 42:
                  s.push(_h);
                  break;
                case 54:
                  return;
                case 66:
                  s.pop();
                  break;
                case 67:
                  s.push(s[s.length - 1]), s[s.length - 2] = s[s.length - 2][c[6 + a[o++]]];
                  break;
                case 88:
                  e = s[s.length - 1];
                  break;
                case 89:
                  return s.pop();
              }
            },
            clone: function clone() {
              var t = g.clone.call(this);
              return t._data = this._data.clone(), t;
            },
            _minBufferSize: 0
          });
        p.Hasher = x.extend({
          cfg: g.extend(),
          init: function init(t) {
            this.cfg = this.cfg.extend(t), this.reset();
          },
          reset: function reset() {
            x.reset.call(this), this._doReset();
          },
          update: function update(t) {
            return this._append(t), this._process(), this;
          },
          finalize: function finalize(t) {
            return t && this._append(t), this._doFinalize();
          },
          blockSize: 16,
          _createHelper: function _createHelper(t) {
            return function (e, n) {
              return new t.init(n).finalize(e);
            };
          },
          _createHmacHelper: function _createHmacHelper(t) {
            return function (e, n) {
              return new _.HMAC.init(t, n).finalize(e);
            };
          }
        });
        var _ = l.algo = {};
        return l;
      }(Math);
      return e;
    }, "object" === _h(405) ? e.exports = o() : s.CryptoJS = o();
  }),
  s = n(function (t, e) {
    var n;
    t.exports = (n = a, function (t) {
      var e = n,
        r = e.lib,
        a = r.WordArray,
        s = r.Hasher,
        o = e.algo,
        c = [],
        i = [];
      !function () {
        function e(e) {
          for (var n = t.sqrt(e), r = 2; r <= n; r++) if (!(e % r)) return !1;
          return !0;
        }
        function n(t) {
          return 4294967296 * (t - (0 | t)) | 0;
        }
        for (var r = 2, a = 0; a < 64;) e(r) && (a < 8 && (c[a] = n(t.pow(r, .5))), i[a] = n(t.pow(r, 1 / 3)), a++), r++;
      }();
      var u = [],
        h = o.SHA256 = s.extend({
          _doReset: function _doReset() {
            this._hash = new a.init(c.slice(0));
          },
          _doProcessBlock: function _doProcessBlock(t, e) {
            for (var n = this._hash.words, r = n[0], a = n[1], s = n[2], o = n[3], c = n[4], h = n[5], f = n[6], l = n[7], p = 0; p < 64; p++) {
              if (p < 16) u[p] = 0 | t[e + p];else {
                var g = u[p - 15],
                  d = (g << 25 | g >>> 7) ^ (g << 14 | g >>> 18) ^ g >>> 3,
                  v = u[p - 2],
                  y = (v << 15 | v >>> 17) ^ (v << 13 | v >>> 19) ^ v >>> 10;
                u[p] = d + u[p - 7] + y + u[p - 16];
              }
              var b = r & a ^ r & s ^ a & s,
                m = (r << 30 | r >>> 2) ^ (r << 19 | r >>> 13) ^ (r << 10 | r >>> 22),
                x = l + ((c << 26 | c >>> 6) ^ (c << 21 | c >>> 11) ^ (c << 7 | c >>> 25)) + (c & h ^ ~c & f) + i[p] + u[p];
              l = f, f = h, h = c, c = o + x | 0, o = s, s = a, a = r, r = x + (m + b) | 0;
            }
            n[0] = n[0] + r | 0, n[1] = n[1] + a | 0, n[2] = n[2] + s | 0, n[3] = n[3] + o | 0, n[4] = n[4] + c | 0, n[5] = n[5] + h | 0, n[6] = n[6] + f | 0, n[7] = n[7] + l | 0;
          },
          _doFinalize: function _doFinalize() {
            var e = this._data,
              n = e.words,
              r = 8 * this._nDataBytes,
              a = 8 * e.sigBytes;
            return n[a >>> 5] |= 128 << 24 - a % 32, n[14 + (a + 64 >>> 9 << 4)] = t.floor(r / 4294967296), n[15 + (a + 64 >>> 9 << 4)] = r, e.sigBytes = 4 * n.length, this._process(), this._hash;
          },
          clone: function clone() {
            var t = s.clone.call(this);
            return t._hash = this._hash.clone(), t;
          }
        });
      e.SHA256 = s._createHelper(h), e.HmacSHA256 = s._createHmacHelper(h);
    }(Math), n.SHA256);
  }),
  o = (n(function (e, n) {
    function r(t) {
      for (var e = "", n = 0; n < t.length;) {
        var r = t.charCodeAt(n++);
        e += r > 63 ? String.fromCharCode(40 ^ r) : 35 == r ? t.charAt(n++) : String.fromCharCode(r);
      }
      return e;
    }
    var s,
      o,
      c = [r("[XDA#t"), "", r("[DAKM"), "pop", r("K@IZkGLMi#t"), r("NZGEk@IZkGLM"), r("X][@"), r("KGFKI#t"), r("BGAF")],
      i = Function.prototype.call,
      u = [90, 57, 0, 96, 1, 20, 3, 38, 19, 57, 2, 28, -3978, 28, -4389, 73, 28, 8367, 73, 28, -1983, 28, -2798, 73, 28, 4785, 73, 65, 36, 38, 19, 57, 2, 28, -6119, 28, 1482, 73, 28, 4641, 73, 20, 31, 38, 24, 0, 67, 38, 88, 33, 56, 57, 3, 75, 57, 4, 15, 20, 84, 38, 89, 57, 5, 28, 8823, 28, 136, 73, 28, -8801, 73, 53, 12, 20, 49, 38, 64, 57, 6, 42, 20, 38, 56, 62, 15, 34, 14, -37, 64, 57, 7, 60, 20, 67, 38, 64, 57, 8, 96, 1, 20, 50, 99];
    function h() {
      var t = ["mJrfA0fZvKK", "nJKZnduYz2XzA29I", "B2jQzwn0", "mJyXodC0mMD3uxbgtq", "mtu5mJbwwM50shq", "m3nOEfL3ta", "C3rYAw5N", "nuTPshj5tW", "mtu0tgD1tev6", "mJeYmda0mvDWwxvWDa", "odeZmtm3DKvOD01r", "odbHrerVywm", "mJG4nZjUC2v3vwW", "mZGXmfnls3HfEq", "mJfUDMPAANy", "lI9JB3jL", "mZi0C0vMz0nU"];
      return (h = function h() {
        return t;
      })();
    }
    function _f(t, e) {
      var n = h();
      return _f = function f(e, r) {
        var a = n[e -= 176];
        if (void 0 === _f.xcjOBx) {
          _f.XMRYcf = function (t) {
            for (var e, n, r = "", a = "", s = 0, o = 0; n = t.charAt(o++); ~n && (e = s % 4 ? 64 * e + n : n, s++ % 4) ? r += String.fromCharCode(255 & e >> (-2 * s & 6)) : 0) n = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);
            for (var c = 0, i = r.length; c < i; c++) a += "%" + ("00" + r.charCodeAt(c).toString(16)).slice(-2);
            return decodeURIComponent(a);
          }, t = arguments, _f.xcjOBx = !0;
        }
        var s = e + n[0].substring(0, 2),
          o = t[s];
        return o ? a = o : (a = _f.XMRYcf(a), t[s] = a), a;
      }, _f(t, e);
    }
    !function (t, e) {
      for (var n = _f, r = t();;) try {
        if (222982 === -parseInt(n(189)) / 1 * (parseInt(n(187)) / 2) + -parseInt(n(181)) / 3 * (-parseInt(n(177)) / 4) + -parseInt(n(183)) / 5 * (-parseInt(n(179)) / 6) + -parseInt(n(190)) / 7 * (-parseInt(n(188)) / 8) + parseInt(n(192)) / 9 * (parseInt(n(180)) / 10) + -parseInt(n(185)) / 11 * (-parseInt(n(176)) / 12) + parseInt(n(186)) / 13 * (-parseInt(n(184)) / 14)) break;
        r.push(r.shift());
      } catch (t) {
        r.push(r.shift());
      }
    }(h), s = t, o = function o(t) {
      var e, n, r;
      n = (e = t).lib.Base, r = e.enc.Utf8, e.algo.HMAC = n.extend({
        init: function init(t, e) {
          var n = _f;
          t = this._hasher = new t.init(), _typeof2(e) == n(182) && (e = r.parse(this.eKey(e)));
          var a = t.blockSize,
            s = 4 * a;
          e.sigBytes > s && (e = t.finalize(e)), e.clamp();
          for (var o = this._oKey = e.clone(), c = this._iKey = e.clone(), i = o.words, u = c.words, h = 0; h < a; h++) i[h] ^= 1549556828, u[h] ^= 909522486;
          o.sigBytes = c.sigBytes = s, this.reset();
        },
        reset: function reset() {
          var t = this._hasher;
          t.reset(), t.update(this._iKey);
        },
        update: function update(t) {
          return this._hasher.update(t), this;
        },
        eKey: function eKey(t) {
          for (var e, n, r, a, s, o, h, f = i, l = u, p = [], g = 0;;) switch (l[g++]) {
            case 3:
              e = p[p.length - 1];
              break;
            case 12:
              h = p.pop(), p[p.length - 1] -= h;
              break;
            case 14:
              p.pop() ? g += l[g] : ++g;
              break;
            case 15:
              p.push(0);
              break;
            case 19:
              p.push(e);
              break;
            case 20:
              null != p[p.length - 2] ? (p[p.length - 3] = f.call(p[p.length - 3], p[p.length - 2], p[p.length - 1]), p.length -= 2) : (h = p[p.length - 3], p[p.length - 3] = h(p[p.length - 1]), p.length -= 2);
              break;
            case 24:
              p.push(new Array(l[g++]));
              break;
            case 28:
              p.push(l[g++]);
              break;
            case 31:
              r = p[p.length - 1];
              break;
            case 34:
              h = p.pop(), p[p.length - 1] = p[p.length - 1] > h;
              break;
            case 36:
              n = p[p.length - 1];
              break;
            case 38:
              p.pop();
              break;
            case 42:
              p.push(o);
              break;
            case 49:
              o = p[p.length - 1];
              break;
            case 50:
              return p.pop();
            case 53:
              p.push(s);
              break;
            case 56:
              p.push(n);
              break;
            case 57:
              p.push(p[p.length - 1]), p[p.length - 2] = p[p.length - 2][c[l[g++]]];
              break;
            case 60:
              p.push(r);
              break;
            case 62:
              p[p.length - 1] = p[p.length - 1].length;
              break;
            case 64:
              p.push(a);
              break;
            case 65:
              p[p.length - 4] = f.call(p[p.length - 4], p[p.length - 3], p[p.length - 2], p[p.length - 1]), p.length -= 3;
              break;
            case 67:
              a = p[p.length - 1];
              break;
            case 73:
              h = p.pop(), p[p.length - 1] += h;
              break;
            case 75:
              null != p[p.length - 1] ? p[p.length - 2] = f.call(p[p.length - 2], p[p.length - 1]) : (h = p[p.length - 2], p[p.length - 2] = h()), p.length--;
              break;
            case 84:
              s = p[p.length - 1];
              break;
            case 88:
              g += l[g];
              break;
            case 89:
              p.push(String);
              break;
            case 90:
              p.push(t);
              break;
            case 96:
              p.push(c[l[g++]]);
              break;
            case 99:
              return;
          }
        },
        finalize: function finalize(t) {
          var e = this._hasher,
            n = e.finalize(t);
          return e.reset(), e.finalize(this._oKey.clone().concat(n));
        }
      });
    }, "object" === _f(178) ? e.exports = o(a) : o(s.CryptoJS);
  }), n(function (t, e) {
    t.exports = a.HmacSHA256;
  })),
  c = n(function (e, n) {
    function r(t) {
      for (var e = "", n = 0; n < t.length;) {
        var r = t.charCodeAt(n++);
        e += r > 63 ? String.fromCharCode(3 ^ r) : 35 == r ? t.charAt(n++) : String.fromCharCode(r);
      }
      return e;
    }
    var s,
      o,
      c = [r("obpwJmgf{Le"), r("pvapwq"), r("`lm`bw")],
      i = Function.prototype.call,
      u = [56, 98, 36, 86, 92, 0, 2, 67, 80, 505, 52, 52, 41, 36, 71, 80, 6617, 80, -2929, 8, 80, -3688, 8, 49, 3, 12, 86, 92, 1, 2, 67, 80, 505, 52, 59, 52, 21, 86, 92, 2, 2, 67, 80, 501, 52, 52, 21, 70];
    function _h2(t, e) {
      var n = f();
      return _h2 = function h(e, r) {
        var a = n[e -= 495];
        if (void 0 === _h2.TcSAAq) {
          _h2.WqTEoG = function (t) {
            for (var e, n, r = "", a = "", s = 0, o = 0; n = t.charAt(o++); ~n && (e = s % 4 ? 64 * e + n : n, s++ % 4) ? r += String.fromCharCode(255 & e >> (-2 * s & 6)) : 0) n = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);
            for (var c = 0, i = r.length; c < i; c++) a += "%" + ("00" + r.charCodeAt(c).toString(16)).slice(-2);
            return decodeURIComponent(a);
          }, t = arguments, _h2.TcSAAq = !0;
        }
        var s = e + n[0].substring(0, 2),
          o = t[s];
        return o ? a = o : (a = _h2.WqTEoG(a), t[s] = a), a;
      }, _h2(t, e);
    }
    function f() {
      var t = ["m0nzuenUCG", "mtK4odKXmtjSDLHZuNC", "mtfrturdDgy", "mJmZnZHXzuXmwxu", "ndvSy2HPreq", "mtK4y0rru2nu", "B2jQzwn0", "lI9JB3jL", "AJa0DMzW", "mZyYnJC0nvntrLjXEa", "nJi1mtq4meD2EhrIEa", "mtC1mtiYoeXLCujzwG", "zw52q29SBgvJDa", "nJa0mdG4Au9kDu15", "nhjbD05Vzq", "mtq3nJngzeznCLi"];
      return (f = function f() {
        return t;
      })();
    }
    !function (t, e) {
      for (var n = _h2, r = t();;) try {
        if (390022 === parseInt(n(507)) / 1 * (-parseInt(n(496)) / 2) + -parseInt(n(509)) / 3 * (-parseInt(n(504)) / 4) + -parseInt(n(502)) / 5 + -parseInt(n(498)) / 6 * (-parseInt(n(508)) / 7) + parseInt(n(506)) / 8 * (-parseInt(n(497)) / 9) + -parseInt(n(503)) / 10 + parseInt(n(495)) / 11 * (parseInt(n(510)) / 12)) break;
        r.push(r.shift());
      } catch (t) {
        r.push(r.shift());
      }
    }(f), s = t, o = function o(t) {
      return function (e) {
        var n = t,
          r = n.lib,
          a = r.WordArray,
          s = r.Hasher,
          o = n.algo,
          f = [];
        !function () {
          for (var t = 0; t < 64; t++) f[t] = 4294967296 * e.abs(e.sin(t + 1)) | 0;
        }();
        var l = o.MD5 = s.extend({
          _doReset: function _doReset() {
            this._hash = new a.init([1732584193, 4023233417, 2562383102, 271733878]);
          },
          _doProcessBlock: function _doProcessBlock(t, e) {
            for (var n = 0; n < 16; n++) {
              var r = e + n,
                a = t[r];
              t[r] = 16711935 & (a << 8 | a >>> 24) | 4278255360 & (a << 24 | a >>> 8);
            }
            var s = this._hash.words,
              o = t[e + 0],
              c = t[e + 1],
              i = t[e + 2],
              u = t[e + 3],
              h = t[e + 4],
              l = t[e + 5],
              y = t[e + 6],
              b = t[e + 7],
              m = t[e + 8],
              x = t[e + 9],
              _ = t[e + 10],
              k = t[e + 11],
              C = t[e + 12],
              w = t[e + 13],
              z = t[e + 14],
              D = t[e + 15],
              B = s[0],
              A = s[1],
              I = s[2],
              S = s[3];
            B = p(B, A, I, S, o, 7, f[0]), S = p(S, B, A, I, c, 12, f[1]), I = p(I, S, B, A, i, 17, f[2]), A = p(A, I, S, B, u, 22, f[3]), B = p(B, A, I, S, h, 7, f[4]), S = p(S, B, A, I, l, 12, f[5]), I = p(I, S, B, A, y, 17, f[6]), A = p(A, I, S, B, b, 22, f[7]), B = p(B, A, I, S, m, 7, f[8]), S = p(S, B, A, I, x, 12, f[9]), I = p(I, S, B, A, _, 17, f[10]), A = p(A, I, S, B, k, 22, f[11]), B = p(B, A, I, S, C, 7, f[12]), S = p(S, B, A, I, w, 12, f[13]), I = p(I, S, B, A, z, 17, f[14]), B = g(B, A = p(A, I, S, B, D, 22, f[15]), I, S, c, 5, f[16]), S = g(S, B, A, I, y, 9, f[17]), I = g(I, S, B, A, k, 14, f[18]), A = g(A, I, S, B, o, 20, f[19]), B = g(B, A, I, S, l, 5, f[20]), S = g(S, B, A, I, _, 9, f[21]), I = g(I, S, B, A, D, 14, f[22]), A = g(A, I, S, B, h, 20, f[23]), B = g(B, A, I, S, x, 5, f[24]), S = g(S, B, A, I, z, 9, f[25]), I = g(I, S, B, A, u, 14, f[26]), A = g(A, I, S, B, m, 20, f[27]), B = g(B, A, I, S, w, 5, f[28]), S = g(S, B, A, I, i, 9, f[29]), I = g(I, S, B, A, b, 14, f[30]), B = d(B, A = g(A, I, S, B, C, 20, f[31]), I, S, l, 4, f[32]), S = d(S, B, A, I, m, 11, f[33]), I = d(I, S, B, A, k, 16, f[34]), A = d(A, I, S, B, z, 23, f[35]), B = d(B, A, I, S, c, 4, f[36]), S = d(S, B, A, I, h, 11, f[37]), I = d(I, S, B, A, b, 16, f[38]), A = d(A, I, S, B, _, 23, f[39]), B = d(B, A, I, S, w, 4, f[40]), S = d(S, B, A, I, o, 11, f[41]), I = d(I, S, B, A, u, 16, f[42]), A = d(A, I, S, B, y, 23, f[43]), B = d(B, A, I, S, x, 4, f[44]), S = d(S, B, A, I, C, 11, f[45]), I = d(I, S, B, A, D, 16, f[46]), B = v(B, A = d(A, I, S, B, i, 23, f[47]), I, S, o, 6, f[48]), S = v(S, B, A, I, b, 10, f[49]), I = v(I, S, B, A, z, 15, f[50]), A = v(A, I, S, B, l, 21, f[51]), B = v(B, A, I, S, C, 6, f[52]), S = v(S, B, A, I, u, 10, f[53]), I = v(I, S, B, A, _, 15, f[54]), A = v(A, I, S, B, c, 21, f[55]), B = v(B, A, I, S, m, 6, f[56]), S = v(S, B, A, I, D, 10, f[57]), I = v(I, S, B, A, y, 15, f[58]), A = v(A, I, S, B, w, 21, f[59]), B = v(B, A, I, S, h, 6, f[60]), S = v(S, B, A, I, k, 10, f[61]), I = v(I, S, B, A, i, 15, f[62]), A = v(A, I, S, B, x, 21, f[63]), s[0] = s[0] + B | 0, s[1] = s[1] + A | 0, s[2] = s[2] + I | 0, s[3] = s[3] + S | 0;
          },
          _doFinalize: function _doFinalize() {
            var t = this._data,
              n = t.words,
              r = 8 * this._nDataBytes,
              a = 8 * t.sigBytes;
            n[a >>> 5] |= 128 << 24 - a % 32;
            var s = e.floor(r / 4294967296),
              o = r;
            n[15 + (a + 64 >>> 9 << 4)] = 16711935 & (s << 8 | s >>> 24) | 4278255360 & (s << 24 | s >>> 8), n[14 + (a + 64 >>> 9 << 4)] = 16711935 & (o << 8 | o >>> 24) | 4278255360 & (o << 24 | o >>> 8), t.sigBytes = 4 * (n.length + 1), this._process();
            for (var c = this._hash, i = c.words, u = 0; u < 4; u++) {
              var h = i[u];
              i[u] = 16711935 & (h << 8 | h >>> 24) | 4278255360 & (h << 24 | h >>> 8);
            }
            return c;
          },
          _eData: function _eData(t) {
            for (var e, n, r, a = i, s = u, o = [], f = 0;;) switch (s[f++]) {
              case 2:
                o.push(e);
                break;
              case 3:
                o.pop() ? ++f : f += s[f];
                break;
              case 8:
                r = o.pop(), o[o.length - 1] += r;
                break;
              case 21:
                return o.pop();
              case 36:
                o.pop();
                break;
              case 41:
                n = o[o.length - 1];
                break;
              case 49:
                r = o.pop(), o[o.length - 1] = o[o.length - 1] === r;
                break;
              case 52:
                null != o[o.length - 2] ? (o[o.length - 3] = a.call(o[o.length - 3], o[o.length - 2], o[o.length - 1]), o.length -= 2) : (r = o[o.length - 3], o[o.length - 3] = r(o[o.length - 1]), o.length -= 2);
                break;
              case 56:
                o.push(_h2);
                break;
              case 59:
                o[o.length - 1] = o[o.length - 1].length;
                break;
              case 67:
                o.push(null);
                break;
              case 70:
                return;
              case 71:
                o.push(n);
                break;
              case 80:
                o.push(s[f++]);
                break;
              case 86:
                o.push(t);
                break;
              case 92:
                o.push(o[o.length - 1]), o[o.length - 2] = o[o.length - 2][c[s[f++]]];
                break;
              case 98:
                e = o[o.length - 1];
            }
          },
          clone: function clone() {
            var t = s.clone.call(this);
            return t._hash = this._hash.clone(), t;
          }
        });
        function p(t, e, n, r, a, s, o) {
          var c = t + (e & n | ~e & r) + a + o;
          return (c << s | c >>> 32 - s) + e;
        }
        function g(t, e, n, r, a, s, o) {
          var c = t + (e & r | n & ~r) + a + o;
          return (c << s | c >>> 32 - s) + e;
        }
        function d(t, e, n, r, a, s, o) {
          var c = t + (e ^ n ^ r) + a + o;
          return (c << s | c >>> 32 - s) + e;
        }
        function v(t, e, n, r, a, s, o) {
          var c = t + (n ^ (e | ~r)) + a + o;
          return (c << s | c >>> 32 - s) + e;
        }
        n.MD5 = s._createHelper(l), n.HmacMD5 = s._createHmacHelper(l);
      }(Math), t.MD5;
    }, "object" === _h2(499) ? e.exports = o(a) : o(s.CryptoJS);
  }),
  i = n(function (t, e) {
    t.exports = a.enc.Hex;
  }),
  u = n(function (t, e) {
    t.exports = a.enc.Utf8;
  }),
  h = n(function (e, n) {
    function r(t) {
      for (var e = "", n = 0; n < t.length;) {
        var r = t.charCodeAt(n++);
        e += r > 63 ? String.fromCharCode(10 ^ r) : 35 == r ? t.charAt(n++) : String.fromCharCode(r);
      }
      return e;
    }
    var s,
      o,
      c = ["enc", r("_~cfy"), r("lxeg]exnKxxks"), r("yfcio"), r("ikff"), r("zxe~e~szo"), r("z#uyb"), r("kzzfs"), r("~e]exnKxxks"), r("}exny"), r("ycmHs~oy"), r("Ugkz1"), r("ifkgz"), r("ibkxK~"), .75, r("xo|oxyo"), r("`ecd"), ""],
      i = Function.prototype.call,
      u = [15, 27, 0, 27, 1, 3, 2, 11, 43, 41, 22, 25, 0, 27, 3, 3, 4, 28, 43, 8, 22, 25, 0, 63, 22, 95, 27, 5, 27, 6, 3, 7, 77, 6, 79, 22, 46, -4928, 46, 4277, 54, 46, 654, 54, 77, 47, 46, -2418, 46, -3374, 54, 46, 5795, 54, 90, 71, 38, 22, 46, -3150, 46, -1262, 54, 46, 4412, 54, 99, 22, 30, 9, 77, 3, 6, 61, 43, 22, 29, 22, 12, 61, 7, 51, -12, 25, 0, 98, 22, 77, 47, 46, 5952, 46, -3096, 54, 46, -2855, 54, 71, 48, 22, 30, 41, 95, 27, 5, 27, 6, 3, 7, 24, 77, 3, 3, 20, 46, 4799, 46, 2068, 54, 46, -6865, 54, 71, 20, 46, 1259, 46, 9203, 54, 46, -10461, 54, 54, 79, 79, 22, 20, 46, 3, 71, 48, 22, 20, 46, -9765, 46, 5444, 54, 46, 4321, 54, 13, 51, -51, 15, 27, 0, 27, 1, 3, 8, 24, 43, 82, 22, 66, 27, 9, 36, 22, 66, 27, 10, 16, 22, 1, 11, 34, 22, 66, 3, 12, 10, 22, 25, 0, 9, 22, 46, -134, 46, -6945, 54, 46, 7079, 54, 40, 22, 30, 302, 58, 86, 46, -5230, 46, 830, 54, 46, 4402, 54, 72, 4, 46, -4798, 46, 2223, 54, 46, 2599, 54, 86, 46, 2385, 46, 9001, 54, 46, -11382, 54, 90, 46, -9460, 46, 2482, 54, 46, 6986, 54, 57, 71, 72, 46, -5459, 46, 7947, 54, 46, -2233, 54, 94, 19, 22, 58, 86, 46, 1634, 46, 1488, 54, 46, -3121, 54, 54, 46, -1541, 46, 5522, 54, 46, -3979, 54, 72, 4, 46, 24, 86, 46, -1538, 46, -6755, 54, 46, 8294, 54, 54, 46, -1325, 46, -9192, 54, 46, 10521, 54, 90, 46, 1485, 46, 4706, 54, 46, -6183, 54, 57, 71, 72, 46, 9862, 46, -1605, 54, 46, -8002, 54, 94, 44, 22, 58, 86, 46, 1643, 46, 5833, 54, 46, -7474, 54, 54, 46, -2272, 46, -3180, 54, 46, 5454, 54, 72, 4, 46, 9810, 46, 9351, 54, 46, -19137, 54, 86, 46, 5563, 46, -8614, 54, 46, 3053, 54, 54, 46, -9021, 46, -230, 54, 46, 9255, 54, 90, 46, 4261, 46, -975, 54, 46, -3278, 54, 57, 71, 72, 46, -224, 46, -5425, 54, 46, 5904, 54, 94, 55, 22, 33, 46, 6165, 46, -5640, 54, 46, -509, 54, 67, 37, 46, 8030, 46, -5865, 54, 46, -2157, 54, 67, 45, 14, 45, 80, 22, 46, 7137, 46, -5234, 54, 46, -1903, 54, 18, 22, 30, 36, 76, 3, 6, 39, 3, 13, 62, 46, 630, 46, -6066, 54, 46, 5442, 54, 46, 3, 50, 71, 57, 72, 46, -8751, 46, -5554, 54, 46, 14368, 54, 94, 43, 43, 22, 89, 22, 50, 46, -9346, 46, 8550, 54, 46, 800, 54, 7, 52, 18, 86, 50, 46, 9367, 46, -4260, 54, 46, -5107, 54, 73, 14, 54, 57, 54, 49, 7, 51, -65, 86, 46, 7478, 46, -3466, 54, 46, -4009, 54, 54, 40, 22, 86, 49, 7, 51, -305, 25, 0, 83, 22, 46, -8106, 46, 9728, 54, 46, -1622, 54, 75, 22, 30, 41, 95, 27, 5, 27, 6, 3, 7, 26, 76, 3, 3, 69, 69, 46, 8638, 46, 3318, 54, 46, -11952, 54, 54, 79, 3, 15, 10, 79, 22, 69, 46, -132, 46, 6635, 54, 46, -6499, 54, 54, 75, 22, 69, 76, 47, 7, 51, -45, 26, 3, 16, 73, 17, 43, 92, 96];
    function h() {
      var t = ["qujdrevgr0HjsKTmtu5puffsu1rvvLDywvPHyMnKzwzNAgLQA2XTBM9WCxjZDhv2D3H5EJaXmJm0nty3odKRlZ0", "mtiWvuXQzvrl", "v1zvvfnsuvbptK1ms0PjseDgrurdqKeTxZK4nZy1ndmYmtb6ExH3DNv0C3jXCg9UBwXRAMLOz2zLzgnIyvPzwa", "mJGWnda1BKvwCvD4", "B2jQzwn0", "nfDLBM1Asa", "mty4ntK0EwLcyMn1", "mtmXmtu1nxHwDxfNBa", "mZbPtvboq1m", "ndG5mZC1zKL0u2jK", "lI9JB3jL", "mtq3otaXmZHqzMDODxC", "mtqXodmXqxbKs1Pk", "mtftrfPHv20", "otG1nZC3mg13CwzuBW"];
      return (h = function h() {
        return t;
      })();
    }
    function _f2(t, e) {
      var n = h();
      return _f2 = function f(e, r) {
        var a = n[e -= 250];
        if (void 0 === _f2.KROlJl) {
          _f2.Ftsylx = function (t) {
            for (var e, n, r = "", a = "", s = 0, o = 0; n = t.charAt(o++); ~n && (e = s % 4 ? 64 * e + n : n, s++ % 4) ? r += String.fromCharCode(255 & e >> (-2 * s & 6)) : 0) n = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);
            for (var c = 0, i = r.length; c < i; c++) a += "%" + ("00" + r.charCodeAt(c).toString(16)).slice(-2);
            return decodeURIComponent(a);
          }, t = arguments, _f2.KROlJl = !0;
        }
        var s = e + n[0].substring(0, 2),
          o = t[s];
        return o ? a = o : (a = _f2.Ftsylx(a), t[s] = a), a;
      }, _f2(t, e);
    }
    !function (t, e) {
      for (var n = _f2, r = t();;) try {
        if (667632 === -parseInt(n(255)) / 1 * (parseInt(n(263)) / 2) + parseInt(n(254)) / 3 * (-parseInt(n(262)) / 4) + parseInt(n(260)) / 5 * (parseInt(n(250)) / 6) + parseInt(n(264)) / 7 + parseInt(n(258)) / 8 * (parseInt(n(251)) / 9) + -parseInt(n(256)) / 10 + parseInt(n(253)) / 11) break;
        r.push(r.shift());
      } catch (t) {
        r.push(r.shift());
      }
    }(h), s = t, o = function o(t) {
      return e = _f2, r = (n = t).lib.WordArray, n.enc.Base64 = {
        stringify: function stringify(t) {
          var e = t.words,
            n = t.sigBytes,
            r = this._map;
          t.clamp();
          for (var a = [], s = 0; s < n; s += 3) for (var o = (e[s >>> 2] >>> 24 - s % 4 * 8 & 255) << 16 | (e[s + 1 >>> 2] >>> 24 - (s + 1) % 4 * 8 & 255) << 8 | e[s + 2 >>> 2] >>> 24 - (s + 2) % 4 * 8 & 255, c = 0; c < 4 && s + .75 * c < n; c++) a.push(r.charAt(o >>> 6 * (3 - c) & 63));
          var i = r.charAt(64);
          if (i) for (; a.length % 4;) a.push(i);
          return a.join("");
        },
        parse: function parse(t) {
          var e = t.length,
            n = this._map,
            a = this._reverseMap;
          if (!a) {
            a = this._reverseMap = [];
            for (var s = 0; s < n.length; s++) a[n.charCodeAt(s)] = s;
          }
          var o = n.charAt(64);
          if (o) {
            var c = t.indexOf(o);
            -1 !== c && (e = c);
          }
          return function (t, e, n) {
            for (var a = [], s = 0, o = 0; o < e; o++) if (o % 4) {
              var c = n[t.charCodeAt(o - 1)] << o % 4 * 2 | n[t.charCodeAt(o)] >>> 6 - o % 4 * 2;
              a[s >>> 2] |= c << 24 - s % 4 * 8, s++;
            }
            return r.create(a, s);
          }(t, e, a);
        },
        encode: function encode(e) {
          for (var n, r, a, s, o, h, f, l, p, g, d, v, y, b, m, x, _, k, C, w, z, D = i, B = u, A = [], I = 0;;) switch (B[I++]) {
            case 1:
              A.push(this[c[B[I++]]]);
              break;
            case 3:
              A.push(A[A.length - 1]), A[A.length - 2] = A[A.length - 2][c[B[I++]]];
              break;
            case 4:
              A[A.length - 2] = A[A.length - 2][A[A.length - 1]], A.length--;
              break;
            case 6:
              A.push(r);
              break;
            case 7:
              z = A.pop(), A[A.length - 1] = A[A.length - 1] < z;
              break;
            case 8:
              r = A[A.length - 1];
              break;
            case 9:
              v = A[A.length - 1];
              break;
            case 10:
              null != A[A.length - 1] ? A[A.length - 2] = D.call(A[A.length - 2], A[A.length - 1]) : (z = A[A.length - 2], A[A.length - 2] = z()), A.length--;
              break;
            case 11:
              A.push(e);
              break;
            case 12:
              A.push(o);
              break;
            case 13:
              z = A.pop(), A[A.length - 1] = A[A.length - 1] >= z;
              break;
            case 14:
              A.push(x);
              break;
            case 15:
              A.push(t);
              break;
            case 16:
              g = A[A.length - 1];
              break;
            case 18:
              k = A[A.length - 1];
              break;
            case 19:
              b = A[A.length - 1];
              break;
            case 20:
              A.push(f);
              break;
            case 22:
              A.pop();
              break;
            case 24:
              A.push(h);
              break;
            case 25:
              A.push(new Array(B[I++]));
              break;
            case 26:
              A.push(C);
              break;
            case 27:
              A[A.length - 1] = A[A.length - 1][c[B[I++]]];
              break;
            case 28:
              A.push(n);
              break;
            case 29:
              A.push(o++);
              break;
            case 30:
              I += B[I];
              break;
            case 33:
              A.push(b);
              break;
            case 34:
              d = A[A.length - 1];
              break;
            case 36:
              p = A[A.length - 1];
              break;
            case 37:
              A.push(m);
              break;
            case 38:
              s = A[A.length - 1];
              break;
            case 39:
              A.push(d);
              break;
            case 40:
              y = A[A.length - 1];
              break;
            case 41:
              n = A[A.length - 1];
              break;
            case 43:
              null != A[A.length - 2] ? (A[A.length - 3] = D.call(A[A.length - 3], A[A.length - 2], A[A.length - 1]), A.length -= 2) : (z = A[A.length - 3], A[A.length - 3] = z(A[A.length - 1]), A.length -= 2);
              break;
            case 44:
              m = A[A.length - 1];
              break;
            case 45:
              z = A.pop(), A[A.length - 1] |= z;
              break;
            case 46:
              A.push(B[I++]);
              break;
            case 47:
              A[A.length - 1] = A[A.length - 1].length;
              break;
            case 48:
              f = A[A.length - 1];
              break;
            case 49:
              A.push(g);
              break;
            case 50:
              A.push(k);
              break;
            case 51:
              A.pop() ? I += B[I] : ++I;
              break;
            case 52:
              A[A.length - 1] ? (++I, --A.length) : I += B[I];
              break;
            case 54:
              z = A.pop(), A[A.length - 1] += z;
              break;
            case 55:
              x = A[A.length - 1];
              break;
            case 57:
              z = A.pop(), A[A.length - 1] *= z;
              break;
            case 58:
              A.push(p);
              break;
            case 61:
              A.push(s);
              break;
            case 62:
              A.push(_);
              break;
            case 63:
              a = A[A.length - 1];
              break;
            case 66:
              A.push(l);
              break;
            case 67:
              z = A.pop(), A[A.length - 1] <<= z;
              break;
            case 69:
              A.push(w);
              break;
            case 71:
              z = A.pop(), A[A.length - 1] -= z;
              break;
            case 72:
              z = A.pop(), A[A.length - 1] >>>= z;
              break;
            case 73:
              A.push(c[B[I++]]);
              break;
            case 75:
              w = A[A.length - 1];
              break;
            case 76:
              A.push(v);
              break;
            case 77:
              A.push(a);
              break;
            case 79:
              A[A.length - 4] = D.call(A[A.length - 4], A[A.length - 3], A[A.length - 2], A[A.length - 1]), A.length -= 3;
              break;
            case 80:
              _ = A[A.length - 1];
              break;
            case 82:
              l = A[A.length - 1];
              break;
            case 83:
              C = A[A.length - 1];
              break;
            case 86:
              A.push(y);
              break;
            case 89:
              A.push(k++);
              break;
            case 90:
              z = A.pop(), A[A.length - 1] %= z;
              break;
            case 92:
              return A.pop();
            case 94:
              z = A.pop(), A[A.length - 1] &= z;
              break;
            case 95:
              A.push(Array);
              break;
            case 96:
              return;
            case 98:
              h = A[A.length - 1];
              break;
            case 99:
              o = A[A.length - 1];
          }
        },
        _map1: e(259),
        _map: e(257)
      }, t.enc.Base64;
      var e, n, r;
    }, "object" === _f2(261) ? e.exports = o(a) : o(s.CryptoJS);
  }),
  f = (n(function (t, e) {
    var n, r, s, o, c, i, u, h;
    t.exports = (r = (n = h = a).lib, s = r.WordArray, o = r.Hasher, c = n.algo, i = [], u = c.SHA1 = o.extend({
      _doReset: function _doReset() {
        this._hash = new s.init([1732584193, 4023233417, 2562383102, 271733878, 3285377520]);
      },
      _doProcessBlock: function _doProcessBlock(t, e) {
        for (var n = this._hash.words, r = n[0], a = n[1], s = n[2], o = n[3], c = n[4], u = 0; u < 80; u++) {
          if (u < 16) i[u] = 0 | t[e + u];else {
            var h = i[u - 3] ^ i[u - 8] ^ i[u - 14] ^ i[u - 16];
            i[u] = h << 1 | h >>> 31;
          }
          var f = (r << 5 | r >>> 27) + c + i[u];
          f += u < 20 ? 1518500249 + (a & s | ~a & o) : u < 40 ? 1859775393 + (a ^ s ^ o) : u < 60 ? (a & s | a & o | s & o) - 1894007588 : (a ^ s ^ o) - 899497514, c = o, o = s, s = a << 30 | a >>> 2, a = r, r = f;
        }
        n[0] = n[0] + r | 0, n[1] = n[1] + a | 0, n[2] = n[2] + s | 0, n[3] = n[3] + o | 0, n[4] = n[4] + c | 0;
      },
      _doFinalize: function _doFinalize() {
        var t = this._data,
          e = t.words,
          n = 8 * this._nDataBytes,
          r = 8 * t.sigBytes;
        return e[r >>> 5] |= 128 << 24 - r % 32, e[14 + (r + 64 >>> 9 << 4)] = Math.floor(n / 4294967296), e[15 + (r + 64 >>> 9 << 4)] = n, t.sigBytes = 4 * e.length, this._process(), this._hash;
      },
      clone: function clone() {
        var t = o.clone.call(this);
        return t._hash = this._hash.clone(), t;
      }
    }), n.SHA1 = o._createHelper(u), n.HmacSHA1 = o._createHmacHelper(u), h.SHA1);
  }), n(function (t, e) {
    var n, r, s, o, c, i, u, h;
    t.exports = (r = (n = h = a).lib, s = r.Base, o = r.WordArray, c = n.algo, i = c.MD5, u = c.EvpKDF = s.extend({
      cfg: s.extend({
        keySize: 4,
        hasher: i,
        iterations: 1
      }),
      init: function init(t) {
        this.cfg = this.cfg.extend(t);
      },
      compute: function compute(t, e) {
        for (var n, r = this.cfg, a = r.hasher.create(), s = o.create(), c = s.words, i = r.keySize, u = r.iterations; c.length < i;) {
          n && a.update(n), n = a.update(t).finalize(e), a.reset();
          for (var h = 1; h < u; h++) n = a.finalize(n), a.reset();
          s.concat(n);
        }
        return s.sigBytes = 4 * i, s;
      }
    }), n.EvpKDF = function (t, e, n) {
      return u.create(n).compute(t, e);
    }, h.EvpKDF);
  }), n(function (e, n) {
    function r(t) {
      for (var e = "", n = 0; n < t.length;) {
        var r = t.charCodeAt(n++);
        e += r > 63 ? String.fromCharCode(37 ^ r) : 35 == r ? t.charAt(n++) : String.fromCharCode(r);
      }
      return e;
    }
    var s,
      o,
      c = ["cfg", r("@]Q@KA"), r("z]CJWHhJA@"), r("@n@#y"), r("zN@#y"), r("W@V@Q"), "enc", r("pQLIV"), r("CWJHrJWAdWWD#y"), r("VILF@"), r("FDII"), r("W@S@WV@"), r("UWJQJQ#yU@"), r("UPVM"), r("DUUI#y"), r("QJrJWAdWWD#y")],
      i = Function.prototype.call,
      u = [25, 25, 50, 0, 19, 1, 98, 83, 42, 0, 37, 25, 22, 42, 2, 37, 25, 25, 19, 3, 59, 83, 42, 4, 37, 25, 19, 5, 45, 37, 29, 10, 20, 0, 20, 1, 70, 2, 27, 49, 67, 44, 28, 0, 20, 3, 70, 4, 74, 49, 24, 44, 28, 0, 89, 44, 18, 4, 45, -7366, 45, -5897, 95, 45, 13264, 95, 98, 50, 44, 84, 65, 18, 70, 3, 35, 45, -4426, 45, 4053, 95, 45, 389, 95, 98, 45, -2057, 45, -1327, 95, 45, 3385, 95, 95, 35, 45, 4243, 45, 5315, 95, 45, -9557, 95, 95, 38, 63, 44, 8, 70, 5, 51, 47, 44, 68, 20, 6, 20, 7, 70, 8, 88, 99, 38, 44, 35, 45, 7385, 45, 1940, 95, 45, -9309, 95, 98, 50, 44, 35, 45, -1422, 45, 4575, 95, 45, -3153, 95, 9, 85, -75, 10, 20, 0, 20, 1, 70, 9, 88, 49, 86, 65];
    function _h3(t, e) {
      var n = f();
      return _h3 = function h(e, r) {
        var a = n[e -= 360];
        if (void 0 === _h3.HOpJED) {
          _h3.nxCpsX = function (t) {
            for (var e, n, r = "", a = "", s = 0, o = 0; n = t.charAt(o++); ~n && (e = s % 4 ? 64 * e + n : n, s++ % 4) ? r += String.fromCharCode(255 & e >> (-2 * s & 6)) : 0) n = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(n);
            for (var c = 0, i = r.length; c < i; c++) a += "%" + ("00" + r.charCodeAt(c).toString(16)).slice(-2);
            return decodeURIComponent(a);
          }, t = arguments, _h3.HOpJED = !0;
        }
        var s = e + n[0].substring(0, 2),
          o = t[s];
        return o ? a = o : (a = _h3.nxCpsX(a), t[s] = a), a;
      }, _h3(t, e);
    }
    function f() {
      var t = ["ntKZnJrrvgXquhG", "ndm3ntGYtLLqvvb2", "mJq0z05rDwHl", "mti2u21Pwg1l", "mJGWmdDcsuTItva", "otm5mtG0zKLWzLLq", "mte1mZe3mhHhDfP3Ca", "lI9LDNbRzgy", "lI9JB3jL", "zMX1C2G", "B2jQzwn0", "mtq4ndvVwMH0DKW", "mZyWz2Tjs0Tp", "mtq2nJqWvvL6DhLL", "C3rYAw5N"];
      return (f = function f() {
        return t;
      })();
    }
    !function (t, e) {
      for (var n = _h3, r = t();;) try {
        if (200046 === parseInt(n(364)) / 1 + -parseInt(n(365)) / 2 + -parseInt(n(370)) / 3 + parseInt(n(366)) / 4 * (parseInt(n(360)) / 5) + parseInt(n(361)) / 6 * (parseInt(n(368)) / 7) + parseInt(n(369)) / 8 + parseInt(n(367)) / 9 * (parseInt(n(362)) / 10)) break;
        r.push(r.shift());
      } catch (t) {
        r.push(r.shift());
      }
    }(f), s = t, o = function o(t) {
      t.lib.Cipher || function (e) {
        var n = t,
          r = n.lib,
          a = r.Base,
          s = r.WordArray,
          o = r.BufferedBlockAlgorithm,
          f = n.enc;
        f.Utf8;
        var l = f.Base64,
          p = n.algo.EvpKDF,
          g = r.Cipher = o.extend({
            cfg: a.extend(),
            createEncryptor: function createEncryptor(t, e) {
              return this.create(this._ENC_XFORM_MODE, t, e);
            },
            createDecryptor: function createDecryptor(t, e) {
              return this.create(this._DEC_XFORM_MODE, t, e);
            },
            init: function init(t, e, n) {
              for (var r, a = i, s = u, o = [], h = 0;;) switch (s[h++]) {
                case 19:
                  o.push(o[o.length - 1]), o[o.length - 2] = o[o.length - 2][c[s[h++]]];
                  break;
                case 22:
                  o.push(t);
                  break;
                case 25:
                  o.push(this);
                  break;
                case 29:
                  return;
                case 37:
                  o.pop();
                  break;
                case 42:
                  o[o.length - 2][c[s[h++]]] = o[o.length - 1], o[o.length - 2] = o[o.length - 1], o.length--;
                  break;
                case 45:
                  null != o[o.length - 1] ? o[o.length - 2] = a.call(o[o.length - 2], o[o.length - 1]) : (r = o[o.length - 2], o[o.length - 2] = r()), o.length--;
                  break;
                case 50:
                  o[o.length - 1] = o[o.length - 1][c[s[h++]]];
                  break;
                case 59:
                  o.push(e);
                  break;
                case 83:
                  null != o[o.length - 2] ? (o[o.length - 3] = a.call(o[o.length - 3], o[o.length - 2], o[o.length - 1]), o.length -= 2) : (r = o[o.length - 3], o[o.length - 3] = r(o[o.length - 1]), o.length -= 2);
                  break;
                case 98:
                  o.push(n);
              }
            },
            _eData: function _eData(t) {
              return t;
            },
            reset: function reset() {
              o.reset.call(this), this._doReset();
            },
            eKey: function eKey(e) {
              for (var n, r, a, s, o, h, f, l = i, p = u, g = [], d = 31;;) switch (p[d++]) {
                case 4:
                  g[g.length - 1] = g[g.length - 1].length;
                  break;
                case 8:
                  g.push(o);
                  break;
                case 9:
                  f = g.pop(), g[g.length - 1] = g[g.length - 1] >= f;
                  break;
                case 10:
                  g.push(t);
                  break;
                case 18:
                  g.push(r);
                  break;
                case 20:
                  g[g.length - 1] = g[g.length - 1][c[6 + p[d++]]];
                  break;
                case 24:
                  r = g[g.length - 1];
                  break;
                case 27:
                  g.push(e);
                  break;
                case 28:
                  g.push(new Array(p[d++]));
                  break;
                case 35:
                  g.push(s);
                  break;
                case 38:
                  g[g.length - 4] = l.call(g[g.length - 4], g[g.length - 3], g[g.length - 2], g[g.length - 1]), g.length -= 3;
                  break;
                case 44:
                  g.pop();
                  break;
                case 45:
                  g.push(p[d++]);
                  break;
                case 47:
                  h = g[g.length - 1];
                  break;
                case 49:
                  null != g[g.length - 2] ? (g[g.length - 3] = l.call(g[g.length - 3], g[g.length - 2], g[g.length - 1]), g.length -= 2) : (f = g[g.length - 3], g[g.length - 3] = f(g[g.length - 1]), g.length -= 2);
                  break;
                case 50:
                  s = g[g.length - 1];
                  break;
                case 51:
                  null != g[g.length - 1] ? g[g.length - 2] = l.call(g[g.length - 2], g[g.length - 1]) : (f = g[g.length - 2], g[g.length - 2] = f()), g.length--;
                  break;
                case 63:
                  o = g[g.length - 1];
                  break;
                case 65:
                  return;
                case 67:
                  n = g[g.length - 1];
                  break;
                case 68:
                  g.push(Array);
                  break;
                case 70:
                  g.push(g[g.length - 1]), g[g.length - 2] = g[g.length - 2][c[6 + p[d++]]];
                  break;
                case 74:
                  g.push(n);
                  break;
                case 84:
                  d += p[d];
                  break;
                case 85:
                  g.pop() ? d += p[d] : ++d;
                  break;
                case 86:
                  return g.pop();
                case 88:
                  g.push(a);
                  break;
                case 89:
                  a = g[g.length - 1];
                  break;
                case 95:
                  f = g.pop(), g[g.length - 1] += f;
                  break;
                case 98:
                  f = g.pop(), g[g.length - 1] -= f;
                  break;
                case 99:
                  g.push(h);
              }
            },
            process: function process(t) {
              return this._append(t), this._process();
            },
            finalize: function finalize(t) {
              return t && this._append(t), this._doFinalize();
            },
            keySize: 4,
            ivSize: 4,
            _ENC_XFORM_MODE: 1,
            _DEC_XFORM_MODE: 2,
            _createHelper: function () {
              function t(t) {
                return _typeof2(t) == _h3(363) ? C : _;
              }
              return function (e) {
                return {
                  encrypt: function encrypt(n, r, a) {
                    return t(r).encrypt(e, n, r, a);
                  },
                  decrypt: function decrypt(n, r, a) {
                    return t(r).decrypt(e, n, r, a);
                  }
                };
              };
            }()
          });
        r.StreamCipher = g.extend({
          _doFinalize: function _doFinalize() {
            var t = _h3;
            return this._process(!!t(373));
          },
          blockSize: 1
        });
        var d = n.mode = {},
          v = r.BlockCipherMode = a.extend({
            createEncryptor: function createEncryptor(t, e) {
              return this.Encryptor.create(t, e);
            },
            createDecryptor: function createDecryptor(t, e) {
              return this.Decryptor.create(t, e);
            },
            init: function init(t, e) {
              this._cipher = t, this._iv = e;
            }
          }),
          y = d.CBC = function () {
            var t = v.extend();
            function e(t, e, n) {
              var r,
                a = this._iv;
              a ? (r = a, this._iv = void 0) : r = this._prevBlock;
              for (var s = 0; s < n; s++) t[e + s] ^= r[s];
            }
            return t.Encryptor = t.extend({
              processBlock: function processBlock(t, n) {
                var r = this._cipher,
                  a = r.blockSize;
                e.call(this, t, n, a), r.encryptBlock(t, n), this._prevBlock = t.slice(n, n + a);
              }
            }), t.Decryptor = t.extend({
              processBlock: function processBlock(t, n) {
                var r = this._cipher,
                  a = r.blockSize,
                  s = t.slice(n, n + a);
                r.decryptBlock(t, n), e.call(this, t, n, a), this._prevBlock = s;
              }
            }), t;
          }(),
          b = (n.pad = {}).Pkcs7 = {
            pad: function pad(t, e) {
              for (var n = 4 * e, r = n - t.sigBytes % n, a = r << 24 | r << 16 | r << 8 | r, o = [], c = 0; c < r; c += 4) o.push(a);
              var i = s.create(o, r);
              t.concat(i);
            },
            unpad: function unpad(t) {
              var e = 255 & t.words[t.sigBytes - 1 >>> 2];
              t.sigBytes -= e;
            }
          };
        r.BlockCipher = g.extend({
          cfg: g.cfg.extend({
            mode: y,
            padding: b
          }),
          reset: function reset() {
            var t;
            g.reset.call(this);
            var e = this.cfg,
              n = e.iv,
              r = e.mode;
            this._xformMode == this._ENC_XFORM_MODE ? t = r.createEncryptor : (t = r.createDecryptor, this._minBufferSize = 1), this._mode && this._mode.__creator == t ? this._mode.init(this, n && n.words) : (this._mode = t.call(r, this, n && n.words), this._mode.__creator = t);
          },
          _doProcessBlock: function _doProcessBlock(t, e) {
            this._mode.processBlock(t, e);
          },
          _doFinalize: function _doFinalize() {
            var t,
              e = _h3,
              n = this.cfg.padding;
            return this._xformMode == this._ENC_XFORM_MODE ? (n.pad(this._data, this.blockSize), t = this._process(!!e(373))) : (t = this._process(!!e(373)), n.unpad(t)), t;
          },
          blockSize: 4
        });
        var m = r.CipherParams = a.extend({
            init: function init(t) {
              this.mixIn(t);
            },
            toString: function toString(t) {
              return (t || this.formatter).stringify(this);
            }
          }),
          x = (n.format = {}).OpenSSL = {
            stringify: function stringify(t) {
              var e = t.ciphertext,
                n = t.salt;
              return (n ? s.create([1398893684, 1701076831]).concat(n).concat(e) : e).toString(l);
            },
            parse: function parse(t) {
              var e,
                n = l.parse(t),
                r = n.words;
              return 1398893684 == r[0] && 1701076831 == r[1] && (e = s.create(r.slice(2, 4)), r.splice(0, 4), n.sigBytes -= 16), m.create({
                ciphertext: n,
                salt: e
              });
            }
          },
          _ = r.SerializableCipher = a.extend({
            cfg: a.extend({
              format: x
            }),
            encrypt: function encrypt(t, e, n, r) {
              r = this.cfg.extend(r);
              var a = t.createEncryptor(n, r),
                s = a.finalize(e),
                o = a.cfg;
              return m.create({
                ciphertext: s,
                key: n,
                iv: o.iv,
                algorithm: t,
                mode: o.mode,
                padding: o.padding,
                blockSize: t.blockSize,
                formatter: r.format
              });
            },
            decrypt: function decrypt(t, e, n, r) {
              return r = this.cfg.extend(r), e = this._parse(e, r.format), t.createDecryptor(n, r).finalize(e.ciphertext);
            },
            _parse: function _parse(t, e) {
              return _typeof2(t) == _h3(363) ? e.parse(t, this) : t;
            }
          }),
          k = (n.kdf = {}).OpenSSL = {
            execute: function execute(t, e, n, r) {
              !r && (r = s.random(8));
              var a = p.create({
                  keySize: e + n
                }).compute(t, r),
                o = s.create(a.words.slice(e), 4 * n);
              return a.sigBytes = 4 * e, m.create({
                key: a,
                iv: o,
                salt: r
              });
            }
          },
          C = r.PasswordBasedCipher = _.extend({
            cfg: _.cfg.extend({
              kdf: k
            }),
            encrypt: function encrypt(t, e, n, r) {
              var a = (r = this.cfg.extend(r)).kdf.execute(n, t.keySize, t.ivSize);
              r.iv = a.iv;
              var s = _.encrypt.call(this, t, e, a.key, r);
              return s.mixIn(a), s;
            },
            decrypt: function decrypt(t, e, n, r) {
              r = this.cfg.extend(r), e = this._parse(e, r.format);
              var a = r.kdf.execute(n, t.keySize, t.ivSize, e.salt);
              return r.iv = a.iv, _.decrypt.call(this, t, e, a.key, r);
            }
          });
      }();
    }, "object" === _h3(374) ? e.exports = o(a) : o(s.CryptoJS);
  }), n(function (t, e) {
    var n;
    t.exports = (n = a, function () {
      var t = n,
        e = t.lib.BlockCipher,
        r = t.algo,
        a = [],
        s = [],
        o = [],
        c = [],
        i = [],
        u = [],
        h = [],
        f = [],
        l = [],
        p = [];
      !function () {
        for (var t = [], e = 0; e < 256; e++) t[e] = e < 128 ? e << 1 : e << 1 ^ 283;
        var n = 0,
          r = 0;
        for (e = 0; e < 256; e++) {
          var g = r ^ r << 1 ^ r << 2 ^ r << 3 ^ r << 4;
          g = g >>> 8 ^ 255 & g ^ 99, a[n] = g, s[g] = n;
          var d = t[n],
            v = t[d],
            y = t[v],
            b = 257 * t[g] ^ 16843008 * g;
          o[n] = b << 24 | b >>> 8, c[n] = b << 16 | b >>> 16, i[n] = b << 8 | b >>> 24, u[n] = b, b = 16843009 * y ^ 65537 * v ^ 257 * d ^ 16843008 * n, h[g] = b << 24 | b >>> 8, f[g] = b << 16 | b >>> 16, l[g] = b << 8 | b >>> 24, p[g] = b, n ? (n = d ^ t[t[t[y ^ d]]], r ^= t[t[r]]) : n = r = 1;
        }
      }();
      var g = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54],
        d = r.AES = e.extend({
          _doReset: function _doReset() {
            if (!this._nRounds || this._keyPriorReset !== this._key) {
              for (var t = this._keyPriorReset = this._key, e = t.words, n = t.sigBytes / 4, r = 4 * ((this._nRounds = n + 6) + 1), s = this._keySchedule = [], o = 0; o < r; o++) o < n ? s[o] = e[o] : (u = s[o - 1], o % n ? n > 6 && o % n == 4 && (u = a[u >>> 24] << 24 | a[u >>> 16 & 255] << 16 | a[u >>> 8 & 255] << 8 | a[255 & u]) : (u = a[(u = u << 8 | u >>> 24) >>> 24] << 24 | a[u >>> 16 & 255] << 16 | a[u >>> 8 & 255] << 8 | a[255 & u], u ^= g[o / n | 0] << 24), s[o] = s[o - n] ^ u);
              for (var c = this._invKeySchedule = [], i = 0; i < r; i++) {
                if (o = r - i, i % 4) var u = s[o];else u = s[o - 4];
                c[i] = i < 4 || o <= 4 ? u : h[a[u >>> 24]] ^ f[a[u >>> 16 & 255]] ^ l[a[u >>> 8 & 255]] ^ p[a[255 & u]];
              }
            }
          },
          encryptBlock: function encryptBlock(t, e) {
            this._doCryptBlock(t, e, this._keySchedule, o, c, i, u, a);
          },
          decryptBlock: function decryptBlock(t, e) {
            var n = t[e + 1];
            t[e + 1] = t[e + 3], t[e + 3] = n, this._doCryptBlock(t, e, this._invKeySchedule, h, f, l, p, s), n = t[e + 1], t[e + 1] = t[e + 3], t[e + 3] = n;
          },
          _doCryptBlock: function _doCryptBlock(t, e, n, r, a, s, o, c) {
            for (var i = this._nRounds, u = t[e] ^ n[0], h = t[e + 1] ^ n[1], f = t[e + 2] ^ n[2], l = t[e + 3] ^ n[3], p = 4, g = 1; g < i; g++) {
              var d = r[u >>> 24] ^ a[h >>> 16 & 255] ^ s[f >>> 8 & 255] ^ o[255 & l] ^ n[p++],
                v = r[h >>> 24] ^ a[f >>> 16 & 255] ^ s[l >>> 8 & 255] ^ o[255 & u] ^ n[p++],
                y = r[f >>> 24] ^ a[l >>> 16 & 255] ^ s[u >>> 8 & 255] ^ o[255 & h] ^ n[p++],
                b = r[l >>> 24] ^ a[u >>> 16 & 255] ^ s[h >>> 8 & 255] ^ o[255 & f] ^ n[p++];
              u = d, h = v, f = y, l = b;
            }
            d = (c[u >>> 24] << 24 | c[h >>> 16 & 255] << 16 | c[f >>> 8 & 255] << 8 | c[255 & l]) ^ n[p++], v = (c[h >>> 24] << 24 | c[f >>> 16 & 255] << 16 | c[l >>> 8 & 255] << 8 | c[255 & u]) ^ n[p++], y = (c[f >>> 24] << 24 | c[l >>> 16 & 255] << 16 | c[u >>> 8 & 255] << 8 | c[255 & h]) ^ n[p++], b = (c[l >>> 24] << 24 | c[u >>> 16 & 255] << 16 | c[h >>> 8 & 255] << 8 | c[255 & f]) ^ n[p++], t[e] = d, t[e + 1] = v, t[e + 2] = y, t[e + 3] = b;
          },
          keySize: 8
        });
      t.AES = e._createHelper(d);
    }(), n.AES);
  }));
function l() {
  var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : Date.now();
  var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "yyyy-MM-dd";
  "string" == typeof t && (t = t.replace(/-/g, "/"));
  var n = new Date(t);
  var r = e;
  var a = {
    "M+": n.getMonth() + 1,
    "d+": n.getDate(),
    "D+": n.getDate(),
    "h+": n.getHours(),
    "H+": n.getHours(),
    "m+": n.getMinutes(),
    "s+": n.getSeconds(),
    "w+": n.getDay(),
    "q+": Math.floor((n.getMonth() + 3) / 3),
    "S+": n.getMilliseconds()
  };
  return /(y+)/i.test(r) && (r = r.replace(RegExp.$1, "".concat(n.getFullYear()).substr(4 - RegExp.$1.length))), Object.keys(a).forEach(function (t) {
    if (new RegExp("(".concat(t, ")")).test(r)) {
      var _e2 = "S+" === t ? "000" : "00";
      r = r.replace(RegExp.$1, 1 == RegExp.$1.length ? a[t] : "".concat(_e2).concat(a[t]).substr("".concat(a[t]).length));
    }
  }), r;
}
function p(t, e) {
  return Object.prototype.toString.call(t) === "[object ".concat(e, "]");
}
function g(_ref) {
  var t = _ref.str,
    e = _ref.len,
    _ref$ele = _ref.ele,
    n = _ref$ele === void 0 ? "0" : _ref$ele,
    _ref$type = _ref.type,
    r = _ref$type === void 0 ? "prefix" : _ref$type;
  if (!(p(t, "String") && e && p(e, "Number") && p(n, "String") && 1 === n.length)) throw new Error("==>formatString：输入不合法。");
  var a = t.length;
  var s = "";
  for (var _t2 = 0; _t2 < e - a; _t2++) s += n;
  return "prefix" === r ? s + t : t + s;
}
function d() {
  var _ref2 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    _ref2$size = _ref2.size,
    t = _ref2$size === void 0 ? 10 : _ref2$size,
    _ref2$dictType = _ref2.dictType,
    e = _ref2$dictType === void 0 ? "number" : _ref2$dictType,
    n = _ref2.customDict;
  var r,
    a = "";
  if (n && "string" == typeof n) r = n;else switch (e) {
    case "alphabet":
      r = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      break;
    case "max":
      r = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_-";
      break;
    default:
      r = "0123456789";
  }
  for (; t--;) a += r[Math.random() * r.length | 0];
  return a;
}
function v(t) {
  return (t + "===".slice((t.length + 3) % 4)).replace(/-/g, "+").replace(/_/g, "/");
}
function y(t) {
  return t.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
var b = ["h5st", "_stk", "_ste"];
function m() {}
function x(t) {
  return "string" == typeof t;
}
function _(t) {
  return "function" == typeof t;
}
function k(t, e) {
  if (z(t)) for (var _n2 in t) {
    if (!1 === e(t[_n2], _n2, t)) return;
  }
}
function C(t, e) {
  var n = e.length;
  var r = 0;
  for (; null != t && r < n;) {
    t = t[e[r++]];
  }
  return r && r == n ? t : void 0;
}
function w(t, e, n) {
  if (!z(t)) return t;
  var r = e.length,
    a = r - 1;
  var s = -1,
    o = t;
  for (; null != o && ++s < r;) {
    var _t3 = e[s];
    if (s === a) return void (o[_t3] = n);
    var _r2 = o[_t3];
    z(_r2) || (_r2 = {}, o[_t3] = _r2), o = _r2;
  }
  return t;
}
function z(t) {
  var e = _typeof2(t);
  return null != t && ("object" === e || "function" === e);
}
function D(t) {
  return "[object Object]" === Object.prototype.toString.call(t);
}
var B = "undefined" != typeof jd ? jd : "undefined" != typeof wx ? wx : null;
var A = {
    getItemSync: function getItemSync(t) {
      if (B && "function" != typeof B.getStorageSync) return null;
      try {
        return B.getStorageSync(t);
      } catch (t) {}
      return null;
    },
    setItemSync: function setItemSync(t, e) {
      if (!B || "function" == typeof B.setStorageSync) try {
        B.setStorageSync(t, e);
      } catch (t) {}
    }
  },
  I = "js-security-xcx/tokens",
  S = "xcx_v4.7.1";
function L() {
  var t = 559,
    e = 555,
    n = 580,
    r = 584,
    a = 897,
    s = {};
  s[o(-567, -554, -577, -t)] = function (t, e) {
    return t | e;
  };
  function o(t, e, n, r) {
    return _H(t - -a, r);
  }
  return s[o(-567, 0, 0, -e)](10 * Math[o(-n, 0, 0, -r)](), 0);
}
function q(t, e) {
  var n = 271,
    r = 281,
    a = 294,
    s = 1287,
    o = 1289,
    c = 280,
    i = 266,
    u = 1321,
    h = 1313,
    f = 1332,
    l = 1328,
    p = 1295,
    g = 1311,
    d = 1314,
    v = 1306,
    y = 1341,
    b = 1312,
    m = 1304,
    x = 1301,
    _ = 1322,
    k = 256,
    C = 264,
    w = 1333,
    z = 285,
    D = 53,
    B = 994,
    A = {};
  function I(t, e, n, r) {
    return _H(n - B, t);
  }
  A.hFetK = function (t, e) {
    return t < e;
  }, A[q(n, r)] = function (t, e) {
    return t * e;
  }, A[q(293, a)] = function (t, e) {
    return t == e;
  }, A[I(s, o, 1304)] = function (t, e) {
    return t < e;
  }, A[q(259, 254)] = function (t, e) {
    return t | e;
  }, A[q(c, i)] = function (t, e) {
    return t * e;
  }, A[I(u, 0, 1302)] = function (t, e) {
    return t - e;
  };
  var S = A;
  var L = [];
  function q(t, e, n, r) {
    return _H(e - -D, t);
  }
  var M = t[I(1342, 0, f)];
  var _iterator = _createForOfIteratorHelper2(t),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _n3 = _step.value;
      if (S.hFetK(S[I(1329, 0, l)](Math[I(p, 0, g)](), M), e) && (L[I(d, 0, v)](_n3), S[I(1357, 0, y)](--e, 0))) break;
      M--;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  var W = "";
  for (var _t4 = 0; S[I(b, 0, m)](_t4, L[I(1353, 0, f)]); _t4++) {
    var _e3 = S[I(b, 0, x)](S[I(_, 0, h)](Math[q(k, C)](), L[I(w, 0, 1332)] - _t4), 0);
    W += L[_e3], L[_e3] = L[S.qXFZe(L[q(z, z)] - _t4, 1)];
  }
  return W;
}
function M(_ref3) {
  var t = _ref3.size,
    e = _ref3.num;
  var n = 1027,
    r = 1048,
    a = 1041,
    s = 1008,
    o = 1046,
    c = 1041,
    i = 1007,
    u = 1019,
    h = 1242,
    f = 1240,
    l = 904,
    p = {};
  p[d(1029, 1034, n)] = function (t, e) {
    return t | e;
  }, p[d(r, 1061, a)] = function (t, e) {
    return t * e;
  };
  var g = p;
  function d(t, e, n, r) {
    return _H(n - 702, e);
  }
  var v = e,
    y = "";
  for (; t--;) y += v[g[d(0, s, n)](g[d(0, o, c)](Math[d(0, i, u)](), v[(b = h, m = f, _H(b - l, m))]), 0)];
  var b, m;
  return y;
}
function W(t, e) {
  var n = 299,
    r = 314,
    a = 310,
    s = 169,
    o = 156,
    c = 498,
    i = 28;
  function u(t, e, n, r) {
    return _H(r - -i, t);
  }
  var h = {};
  h[u(304, 0, 0, 309)] = function (t, e) {
    return t < e;
  }, h.wIgQb = function (t, e) {
    return t != e;
  };
  var f = h;
  function l(t, e, n, r) {
    return _H(r - -c, e);
  }
  for (var _c = 0; f[u(n, 0, 0, 309)](_c, e[u(r, 0, 0, a)]); _c++) {
    var _n4 = t.indexOf(e[_c]);
    f[l(0, -166, 0, -s)](_n4, -1) && (t = t[l(0, -o, 0, -162)](e[_c], ""));
  }
  return t;
}
function _H(t, e) {
  var n = j();
  return _H = function H(e, r) {
    var a = n[e -= 306];
    if (void 0 === _H.foSvFW) {
      _H.vtksQt = function (t) {
        var e = "",
          n = "";
        for (var _n5, _r3, _a = 0, _s = 0; _r3 = t.charAt(_s++); ~_r3 && (_n5 = _a % 4 ? 64 * _n5 + _r3 : _r3, _a++ % 4) ? e += String.fromCharCode(255 & _n5 >> (-2 * _a & 6)) : 0) _r3 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(_r3);
        for (var _t5 = 0, _r4 = e.length; _t5 < _r4; _t5++) n += "%" + ("00" + e.charCodeAt(_t5).toString(16)).slice(-2);
        return decodeURIComponent(n);
      }, t = arguments, _H.foSvFW = !0;
    }
    var s = e + n[0],
      o = t[s];
    return o ? a = o : (a = _H.vtksQt(a), t[s] = a), a;
  }, _H(t, e);
}
function j() {
  var t = ["otu2mty1rKv5rxDr", "D0LNuwi", "D0D3AMG", "Cg9W", "Cwv1EK0", "yMvTBuG", "qMfPBwe", "rejssNO", "CMvWBgfJzq", "yMjAuLq", "BgvUz3rO", "rMHHC3m", "mZu4ntC1otbgEKH4qxu", "C2XPy2u", "C3bSAxq", "DuDgteS", "y1H3Dum", "AhjZu0i", "ntKWotG4nMvRDevkvq", "tLLmwfy", "CfDZu2G", "qxHhAfO", "CvHgwMu", "A05Tt3u", "wgHMueW", "mtHpEeXorwu", "ChvZAa", "mtiZmZC1nwLTv01eBW", "y29Uy2f0", "C2L6zq", "mtj5q3DRCgW", "CMfUzg9T", "wMvLvwG", "sLDvCui", "AM9PBG", "otiWnZn6zKj2ug8", "mxvJDdzKmgPOCq", "mtrMtuPfBva", "mtq1mJa2mNfzBK5HqW", "AMrRvgK", "Dg9tDhjPBMC", "mJqXnJq0mhD4BxjtDq"];
  return (j = function j() {
    return t;
  })();
}
!function (t, e) {
  var n = 399,
    r = 404,
    a = 741,
    s = 730,
    o = 706,
    c = 725,
    i = 395,
    u = 398,
    h = 741,
    f = 733,
    l = 754,
    p = 414;
  function g(t, e, n, r) {
    return _H(e - p, t);
  }
  var d = j();
  function v(t, e, n, r) {
    return _H(e - -723, n);
  }
  for (;;) try {
    if (843897 === -parseInt(v(0, -n, -392)) / 1 + parseInt(g(723, 737)) / 2 * (parseInt(v(0, -402, -r)) / 3) + -parseInt(g(a, s)) / 4 * (parseInt(g(717, 727)) / 5) + parseInt(g(o, c)) / 6 * (-parseInt(v(0, -i, -u)) / 7) + parseInt(g(760, h)) / 8 + -parseInt(v(0, -377, -356)) / 9 + parseInt(g(f, l)) / 10) break;
    d.push(d.shift());
  } catch (t) {
    d.push(d.shift());
  }
}();
var K = new ( /*#__PURE__*/function () {
  function _class() {
    _classCallCheck2(this, _class);
    this._cache = "", this._flag = 4.7, this._storageFpKey = "js-security-xcx/vk1_".concat(this._flag);
  }
  return _createClass2(_class, [{
    key: "_checkValidity",
    value: function _checkValidity(t) {
      return x(t) && 16 === t.length;
    }
  }, {
    key: "getFp",
    value: function getFp() {
      if (this._cache) return {
        v: this._cache,
        t: 1
      };
      var t = A.getItemSync(this._storageFpKey);
      if (this._checkValidity(null != t && "object" == _typeof2(t) ? t._data : null)) return this._cache = t._data, {
        v: this._cache,
        t: 2
      };
      {
        var _t6 = function () {
            var t = 472,
              e = 470,
              n = 330,
              r = 320,
              a = 337,
              s = 311,
              o = 323,
              c = 334,
              i = 454,
              u = 443,
              h = 346,
              f = 339,
              l = 337,
              p = 343,
              g = 355,
              d = 436,
              v = 340,
              y = 356,
              b = 478,
              m = 331,
              x = 463,
              _ = 448,
              k = 472,
              C = 134,
              w = 5;
            function z(t, e, n, r) {
              return _H(e - w, r);
            }
            var D = {
                cXwuC: function cXwuC(t, e, n) {
                  return t(e, n);
                },
                hrsSB: function hrsSB(t) {
                  return t();
                },
                ODEeR: function ODEeR(t, e, n) {
                  return t(e, n);
                },
                pWsSh: function pWsSh(t, e) {
                  return t + e;
                },
                ZeeUh: function ZeeUh(t, e) {
                  return t(e);
                },
                bemmH: function bemmH(t, e) {
                  return t(e);
                },
                uGFLK: function uGFLK(t, e) {
                  return t - e;
                },
                kNmOu: function kNmOu(t, e) {
                  return t - e;
                },
                qeuzM: function qeuzM(t, e) {
                  return t > e;
                },
                DBRJz: function DBRJz(t, e) {
                  return t - e;
                }
              },
              B = I(452, 476, 451, 456);
            var A = D[I(t, 496, e, 478)](q, B, 5);
            function I(t, e, n, r) {
              return _H(r - C, e);
            }
            var S = D[z(0, 350, 0, n)](L),
              j = D.ODEeR(W, B, A);
            var K = {};
            K[z(0, r, 0, a)] = S, K.num = j;
            var E = D[z(0, s, 0, 291)](D.pWsSh(D[z(0, o, 0, c)](M, K) + A, D[z(0, 338, 0, 330)](M, {
                size: D.uGFLK(D[z(0, 348, 0, 340)](D[I(0, i, 0, u)](16, 5), S), 1),
                num: j
              })), S)[I(0, 455, 0, 476)](""),
              G = E[z(0, h, 0, 325)](0, 15),
              O = E[z(0, 346, 0, f)](15),
              N = [];
            for (; D[z(0, l, 0, 342)](G[z(0, p, 0, g)], 0);) N[I(0, d, 0, 446)](D[z(0, v, 0, y)](35, parseInt(G[I(0, b, 0, 465)](), 36))[z(0, m, 0, v)](36));
            return N = N[I(0, x, 0, _)](O), N[I(0, k, 0, 454)]("");
          }(),
          _e4 = {
            _expire: Date.now() + 31536e6,
            _data: _t6
          };
        return A.setItemSync(this._storageFpKey, _e4), this._cache = _t6, {
          v: this._cache,
          t: 0
        };
      }
    }
  }, {
    key: "__clear",
    value: function __clear() {
      this._cache = "";
    }
  }]);
}())();
function E(t) {
  return t && t.v && t.e > Date.now();
}
var G = new ( /*#__PURE__*/function () {
    function _class2() {
      _classCallCheck2(this, _class2);
      this._maxCacheCount = 200, this._cache = null;
    }
    return _createClass2(_class2, [{
      key: "getToken",
      value: function getToken(t, e) {
        if (!this._cache) {
          var _t7 = A.getItemSync(I);
          this._cache = D(_t7) ? _t7 : {};
        }
        var n = C(this._cache, [t, e]);
        return E(n) ? n.v : null;
      }
    }, {
      key: "saveToken",
      value: function saveToken(t, e, n) {
        if (!this._cache) {
          var _t8 = A.getItemSync(I);
          this._cache = D(_t8) ? _t8 : {};
        }
        var r = this._extractMaxAgeFromToken(n);
        if (r) {
          var _a2 = {
            v: n,
            e: Date.now() + r
          };
          w(this._cache, [t, e], _a2), this._store();
        }
      }
    }, {
      key: "_store",
      value: function _store() {
        if (!this._cache) return;
        var t = [];
        k(this._cache, function (e, n) {
          k(e, function (e, r) {
            E(e) && t.push({
              fp: n,
              appId: r,
              data: e
            });
          });
        }), t.length > this._maxCacheCount && (t = t.sort(function (t, e) {
          return e.data.e - t.data.e;
        }), t = t.slice(0, this._maxCacheCount));
        var e = {};
        t.forEach(function (_ref4) {
          var t = _ref4.fp,
            n = _ref4.appId,
            r = _ref4.data;
          w(e, [t, n], r);
        }), this._cache = e, A.setItemSync(I, e);
      }
    }, {
      key: "__clear",
      value: function __clear() {
        this._cache = {};
      }
    }, {
      key: "_extractMaxAgeFromToken",
      value: function _extractMaxAgeFromToken(t) {
        if (x(t)) {
          var _e5 = t.slice(13, 15),
            _n6 = 60 * parseInt(_e5, 16) * 60 * 1e3;
          if (!isNaN(_n6)) return _n6;
        }
        return null;
      }
    }]);
  }())(),
  O = {
    UNSIGNABLE_PARAMS: 1,
    APPID_ABSENT: 2,
    REQUEST_TOKEN_FAILED: 3,
    GENERATE_SIGNATURE_FAILED: 4,
    UNHANDLED_ERROR: -1
  };
function N(t, e, n) {
  this.id = t, this.message = e, this.extraData = n, Error.captureStackTrace && Error.captureStackTrace(this, N);
}
N.prototype = Object.create(Error.prototype), N.prototype.constructor = N;
var P = n(function (t, e) {
  var n;
  n = function n(t) {
    t.version = "1.3.1", t.bstr = function (t, e) {
      var n = 1,
        r = 0,
        a = t.length,
        s = 0;
      "number" == typeof e && (n = 65535 & e, r = e >>> 16);
      for (var o = 0; o < a;) {
        for (s = Math.min(a - o, 2654) + o; o < s; o++) r += n += 255 & t.charCodeAt(o);
        n = 15 * (n >>> 16) + (65535 & n), r = 15 * (r >>> 16) + (65535 & r);
      }
      return r % 65521 << 16 | n % 65521;
    }, t.buf = function (t, e) {
      var n = 1,
        r = 0,
        a = t.length,
        s = 0;
      "number" == typeof e && (n = 65535 & e, r = e >>> 16 & 65535);
      for (var o = 0; o < a;) {
        for (s = Math.min(a - o, 2654) + o; o < s; o++) r += n += 255 & t[o];
        n = 15 * (n >>> 16) + (65535 & n), r = 15 * (r >>> 16) + (65535 & r);
      }
      return r % 65521 << 16 | n % 65521;
    }, t.str = function (t, e) {
      var n = 1,
        r = 0,
        a = t.length,
        s = 0,
        o = 0,
        c = 0;
      "number" == typeof e && (n = 65535 & e, r = e >>> 16);
      for (var i = 0; i < a;) {
        for (s = Math.min(a - i, 2918); s > 0;) (o = t.charCodeAt(i++)) < 128 ? n += o : o < 2048 ? (r += n += 192 | o >> 6 & 31, --s, n += 128 | 63 & o) : o >= 55296 && o < 57344 ? (r += n += 240 | (o = 64 + (1023 & o)) >> 8 & 7, --s, r += n += 128 | o >> 2 & 63, --s, r += n += 128 | (c = 1023 & t.charCodeAt(i++)) >> 6 & 15 | (3 & o) << 4, --s, n += 128 | 63 & c) : (r += n += 224 | o >> 12 & 15, --s, r += n += 128 | o >> 6 & 63, --s, n += 128 | 63 & o), r += n, --s;
        n = 15 * (n >>> 16) + (65535 & n), r = 15 * (r >>> 16) + (65535 & r);
      }
      return r % 65521 << 16 | n % 65521;
    };
  }, "undefined" == typeof DO_NOT_EXPORT_ADLER ? n(e) : n({});
});
function J(t, e, n, r) {
  return _et(r - -544, n);
}
!function (t, e) {
  var n = 529,
    r = 513,
    a = 589,
    s = 522,
    o = 522,
    c = 514,
    i = 545,
    u = 564,
    h = 534,
    f = 409,
    l = 381,
    p = 354,
    g = 445,
    d = 412,
    v = 447,
    y = 433,
    b = 981,
    m = 863;
  function x(t, e, n, r) {
    return _et(e - -m, n);
  }
  var _ = U();
  function k(t, e, n, r) {
    return _et(t - -b, n);
  }
  for (;;) try {
    if (420103 === -parseInt(k(-n, 0, -r)) / 1 * (-parseInt(k(-554, 0, -a)) / 2) + -parseInt(k(-540, 0, -s)) / 3 * (parseInt(k(-o, 0, -c)) / 4) + -parseInt(k(-i, 0, -u)) / 5 + -parseInt(k(-h, 0, -n)) / 6 + -parseInt(x(0, -377, -f)) / 7 * (parseInt(x(0, -l, -p)) / 8) + -parseInt(x(0, -g, -d)) / 9 + parseInt(x(0, -v, -y)) / 10) break;
    _.push(_.shift());
  } catch (t) {
    _.push(_.shift());
  }
}();
var R = Q(-229, -240, -235) + J(0, 0, -55, -69);
function Z() {
  var t = 350,
    e = 322,
    n = 322,
    r = 355,
    a = 320,
    s = 328,
    o = 335,
    c = 271,
    i = 283,
    f = 313,
    l = 354,
    p = 334,
    g = 1197,
    v = 1149,
    b = 1161,
    m = 354,
    x = 1170,
    _ = 1202,
    k = 1156,
    C = 1173,
    w = 306,
    z = 328,
    D = 1135,
    B = 1097,
    A = 1115,
    I = 270,
    S = 293,
    L = 322,
    q = 318,
    M = 335,
    W = 304,
    H = 370,
    j = 334,
    K = 1198,
    E = 1153,
    G = 291,
    O = 1176,
    N = 1167,
    P = 1181,
    R = 336,
    Z = 353,
    U = 341,
    T = 385,
    F = 359,
    V = 1121,
    $ = 1119,
    tt = 1144,
    et = 364,
    nt = 1109,
    rt = 1126,
    at = 1186,
    st = 1194,
    ot = 1170,
    ct = 1164,
    it = 1172,
    ut = 418,
    ht = 1404,
    ft = {
      YjgWg: function YjgWg(t) {
        return t();
      },
      VhwrQ: function VhwrQ(t, e) {
        return t(e);
      },
      lMLOC: function lMLOC(t, e) {
        return t + e;
      },
      UZaHM: function UZaHM(t, e) {
        return t + e;
      },
      rzYsw: function rzYsw(t, e) {
        return t + e;
      },
      UykMh: function UykMh(t, e) {
        return t + e;
      },
      qhRyb: function qhRyb(t, e) {
        return t + e;
      }
    };
  var lt = ft[pt(1099, 1146, 1138, 1128)](Y);
  function pt(t, e, n, r) {
    return Q(n, e - 60, r - ht);
  }
  var gt = {};
  function dt(t, e, n, r) {
    return J(0, 0, t, r - ut);
  }
  return gt[dt(t, 334, e, n)] = "tk", gt[dt(r, a, s, o)] = "03", gt[dt(c, i, f, 304)] = "a", gt[dt(l, 0, 0, p)] = "41", gt[pt(0, g, v, b)] = "l", gt[dt(338, 0, 0, m)] = function () {
    var t = {
        _0x16a037: 866,
        _0x13da68: 854,
        _0xc40bf5: 831,
        _0xc74cf4: 862,
        _0x48cb9d: 144,
        _0x3cd026: 143,
        _0x5c47a4: 151,
        _0x4ba1ad: 141,
        _0x47b213: 137,
        _0xf9d7de: 119,
        _0x4acd46: 128,
        _0x44db9d: 112,
        _0x4c7c1d: 78,
        _0x5b9d48: 96,
        _0x3bd71a: 114,
        _0x28506e: 853,
        _0x48bd9b: 852,
        _0x131bc6: 851,
        _0x3a65f9: 894,
        _0x241382: 896,
        _0x4e3384: 198,
        _0x2cbe01: 891,
        _0xd8852c: 863,
        _0x4d840e: 156,
        _0x277d41: 173,
        _0x1477ff: 171,
        _0x4f3d05: 182,
        _0x3d052e: 846,
        _0x21dc39: 907,
        _0x5d1b0a: 900,
        _0x2b4cdc: 160,
        _0x17d56d: 179,
        _0x1974a7: 166,
        _0x48fbf5: 113,
        _0x3d8bc1: 122,
        _0x1d0c5e: 132,
        _0x18f446: 95,
        _0x478453: 138,
        _0x31675d: 132
      },
      e = {
        _0x1a96f5: 207,
        _0x53c273: 38
      },
      n = {
        _0x2142a5: 125,
        _0x278f08: 1132,
        _0x1d48b4: 370
      },
      r = {
        KemSh: function KemSh(t, e) {
          return t(e);
        },
        ccMjd: function ccMjd(t, e) {
          return t + e;
        },
        lQtqH: function lQtqH(t, e) {
          return t * e;
        },
        yixbd: function yixbd(t, e) {
          return t < e;
        },
        sYqZS: function sYqZS(t, e) {
          return t < e;
        },
        FsbcH: function FsbcH(t, e) {
          return t < e;
        },
        KjdGo: function KjdGo(t, e) {
          return t(e);
        }
      },
      a = {};
    function s(t, e, r, a) {
      return Q(r, e - n._0x2142a5, t - n._0x278f08);
    }
    a[s(t._0x16a037, t._0x13da68, t._0xc40bf5)] = 32, a[p(-t._0x48cb9d, -t._0x3cd026, -t._0x48cb9d, -111)] = p(-t._0x5c47a4, -t._0x4ba1ad, -169, -125), a.customDict = null;
    var o = r[p(-t._0x47b213, -147, -t._0xf9d7de, -t._0x4acd46)](d, a),
      c = ["1", "2", "3"],
      i = ["+", "x"],
      f = r.ccMjd(2, Math[p(-t._0x44db9d, -t._0x4c7c1d, -t._0x5b9d48, -t._0x3bd71a)](r.lQtqH(Math.random(), 4))),
      l = "";
    for (var _e6 = 0; r[s(t._0x28506e, t._0x48bd9b, t._0x131bc6)](_e6, f); _e6++) l += c[Math[s(t._0x3a65f9, 888, 930)](3 * Math.random())], r[p(-167, -144, -t._0x4e3384, -156)](_e6, f - 1) && (l += i[Math.floor(r[s(t._0x2cbe01, t._0xd8852c, 906)](Math[p(-t._0x4d840e, -t._0x277d41, -t._0x1477ff, -t._0x4f3d05)](), 2))]);
    function p(t, n, r, a) {
      return J(e._0x1a96f5, 0, a, t - -e._0x53c273);
    }
    r.FsbcH(l[s(t._0x3d052e, 855, 822)], 9) && (l += o[s(t._0x21dc39, t._0x5d1b0a, 910)](0, 9 - l[p(-t._0x2b4cdc, -t._0x17d56d, -127, -t._0x1974a7)]));
    var g = u[p(-t._0x48fbf5, -t._0x3d8bc1, -t._0x1d0c5e, -t._0x18f446)](l);
    return r[p(-t._0x478453, -144, -t._0x48fbf5, -156)](y, h[p(-119, -t._0x31675d, -98, -119)](g));
  }(), gt.cipher = lt, gt[pt(0, 1165, 1148, x)] = ft[pt(0, _, k, C)](X, ft[dt(w, 0, 0, 313)](ft[pt(0, 1116, 1142, D)](ft[pt(0, B, D, A)](ft[dt(I, 0, 0, S)](gt[dt(297, 0, 0, L)] + gt[dt(321, 0, 0, 335)], gt[dt(q, 0, 0, W)]), gt[dt(H, 0, 0, j)]), gt[pt(0, K, E, 1161)]), gt.expr) + gt.cipher), ft[dt(G, 0, 0, z)](ft[pt(0, O, N, P)](ft.UykMh(ft[dt(R, 0, 0, Z)](ft[dt(U, 0, 0, 359)](ft[dt(T, 0, 0, F)](gt[pt(0, V, $, tt)], gt[dt(et, 0, 0, M)]), gt[pt(0, nt, $, rt)]) + gt[pt(0, at, st, ot)], gt.expires), gt[pt(0, k, O, 1161)]), gt.expr), gt[pt(0, ct, tt, it)]);
}
function U() {
  var t = ["mNjxtxvuta", "C2XPy2u", "EwL4yMq", "CgXHDgzVCM0", "Bwf4", "wwPNv2C", "CffWtLC", "svnNEfi", "sfbjBNO", "mtG4ota0nvjzyxbXDG", "Cg93", "zgLJDfr5Cgu", "Be1mt0m", "y0LjCei", "mZK2mda5Cxb0tNjH", "C2L6zq", "ChjVDg90ExbL", "s2PKr28", "s2vTu2G", "BwfW", "mZK0ndGWmM5UA2jWtq", "BwfNAwm", "y2LWAgvYDgv4Da", "sMLLu1a", "zM9YrwfJAa", "mtu5ntuZBfL3C3DA", "Dg9tDhjPBMC", "CNPzC3C", "C2v0vwLUDdmY", "q2zIDwC", "C2v0", "vfjytvC", "mtjIDxHTqLK", "zxHWAxjLCW", "DMvYC2LVBG", "BM93", "C3rYAw5NAwz5", "rK5lv24", "ChjVzhvJzxi", "z2v0rNa", "Bff0CuG", "y2fSBa", "CgfYC2u", "zMXVB3i", "v0Hdyxe", "rK5Ru2y", "jfLYjtm5xvrdmG", "ywrSzxiZmG", "Dv9Wpcy5", "y2LWAgvY", "vMH3CLe", "vKf4tui", "CwHsEwi", "zxHWCG", "A0fPrhC", "mtiWC2zhC2T3", "C3vIC3rY", "mdaWmdaWmda", "vxLRtwG", "mJy4odaWtg9hugf1", "AM9PBG", "C1LXwLm", "mJi3mtG4mdbzB1D0su0", "mdyWnZa4", "mZy0mdv0vgL0Ew4", "vvPHse0", "y2HHCKnVzgvbDa", "vfK1rZvJsvf6oq", "BgvUz3rO", "zw5JCNLWDa", "BNLzqM8", "yNvM", "CMfUzg9T"];
  return (U = function U() {
    return t;
  })();
}
function X(t) {
  var e = 1157,
    n = 622,
    r = 1183,
    a = 1182,
    s = 1177,
    o = 1184,
    c = 1163,
    i = 1194,
    u = 1123,
    h = 1132,
    f = 659,
    l = 12,
    p = 866,
    g = 1243;
  function d(t, e, n, r) {
    return J(0, 0, r, t - g);
  }
  var v = {};
  function y(t, e, n, r) {
    return Q(e, e - l, r - p);
  }
  v[d(e, 0, 0, 1146)] = function (t, e) {
    return t >>> e;
  }, v[y(0, 615, 0, n)] = function (t, e) {
    return t + e;
  }, v.nyYBo = d(r, 0, 0, a), v[d(s, 0, 0, o)] = function (t, e) {
    return t - e;
  };
  var b = v;
  var m = P.str(t);
  m = b.TRXMW(m, 0);
  var x = b[d(c, 0, 0, i)](b[d(u, 0, 0, 1097)], m[d(1152, 0, 0, h)](16));
  return x[y(0, f, 0, 641)](b.VAxMB(x[d(1121, 0, 0, 1126)], 8));
}
function Y() {
  var t = 815,
    e = 758,
    n = 771,
    r = 34,
    a = 811,
    s = 821,
    o = 856,
    c = 830,
    l = 84,
    p = 104,
    d = 47,
    v = 63,
    b = 86,
    m = 82,
    x = 101,
    _ = 36,
    k = 3,
    C = 818,
    w = 82,
    z = 782,
    D = 805,
    B = 847,
    A = 787,
    I = 812,
    S = 62,
    L = 157,
    q = 893,
    M = {
      kAiDw: function kAiDw(t, e) {
        return t(e);
      },
      Xnnha: W(778, 770) + "WS",
      mjcsf: function mjcsf(t, e, n, r, a) {
        return t(e, n, r, a);
      },
      WHCaq: function WHCaq(t, e) {
        return t(e);
      },
      ISgxR: function ISgxR(t, e) {
        return t(e);
      },
      JieSP: function JieSP(t, e) {
        return t(e);
      },
      Cfbug: "0102030405" + W(776, 766),
      FNkSf: function FNkSf(t, e) {
        return t(e);
      }
    };
  function W(t, e, n, r) {
    return J(0, 0, t, e - q);
  }
  var H = K[W(817, t)]().v;
  function j(t, e, n, r) {
    return J(0, 0, n, t - L);
  }
  var E = H[W(e, n)];
  E > 16 ? H = H[j(41, 0, r)](0, 16) : E < 16 && (H = M.kAiDw(g, {
    str: H,
    len: 16,
    ele: "0"
  }));
  var G = "",
    O = Date[W(a, a)](),
    N = M.Xnnha,
    P = M.mjcsf(T, H, O, "LS", N);
  G += M[W(o, c)](V, P), G += M[j(l, 0, p)](V, "LS"), G += M[j(d, 0, 57)](V, N), G += M[W(843, 820)](tt, O), G += M[j(v, 0, b)](V, H);
  var Z = i[j(m, 0, x)](G);
  var U = f[j(_, 0, k)](Z, u[W(799, C)](R), {
    iv: u[j(w, 0, 55)](M[W(z, D)])
  });
  return M[W(B, s)](y, h[W(A, I)](U[j(S, 0, 60)]));
}
function T(t, e, n, r) {
  var a = 289,
    s = 266,
    o = 254,
    c = 245,
    i = 278,
    u = 262,
    h = 313,
    f = 1167,
    l = 1157,
    p = 1200,
    g = 279,
    d = 271,
    v = 279,
    y = 267,
    b = 268,
    m = 283,
    x = 286,
    _ = 268,
    k = 1155,
    C = 1149,
    w = 1209,
    z = 1198,
    D = 1144,
    B = 299,
    A = 294,
    I = 215,
    S = 235,
    L = 355,
    q = 442,
    M = 436,
    W = 339,
    H = 1258;
  function j(t, e, n, r) {
    return J(0, 0, e, r - H);
  }
  var K = {
    nPBWa: function nPBWa(t, e) {
      return t(e);
    },
    HPInz: function HPInz(t, e) {
      return t + e;
    },
    QPsBs: function QPsBs(t, e) {
      return t - e;
    }
  };
  var E = new Uint8Array(16);
  Array[N(a, s, o)][N(c, i, u)][N(h, 275, 279)](E, function (e, n, r) {
    var a, s;
    r[n] = t[(a = -q, s = -M, N(a, a - W, s - -667))](n);
  });
  var G = K.nPBWa($, e),
    O = new Uint8Array(2);
  function N(t, e, n, r) {
    return J(0, 0, t, n - L);
  }
  Array[j(0, f, 0, l)][j(0, p, 0, 1165)][N(243, 247, g)](O, function (t, e, r) {
    r[e] = n.charCodeAt(e);
  });
  var R = new Uint8Array(12);
  Array.prototype[N(256, 0, u)][N(d, 0, v)](R, function (t, e, n) {
    var a, s;
    n[e] = r[(a = -I, s = -S, j(0, s, 0, a - -1349))](e);
  });
  var Z = new Uint8Array(38);
  Z[N(y, 0, b)](O), Z[N(m, 0, b)](R, 2), Z[N(x, 0, _)](G, 14), Z[N(264, 0, _)](E, 22);
  var U = P[j(0, k, 0, 1139)](Z);
  U >>>= 0;
  var X = K[j(0, 1132, 0, C)](j(0, w, 0, z), U[j(0, D, 0, 1167)](16));
  return X[N(B, 0, A)](K.QPsBs(X.length, 8));
}
function F(t) {
  var e = 1145,
    n = 1182,
    r = 1192,
    a = 1204,
    s = 159,
    o = 1280,
    c = 40;
  function i(t, e, n, r) {
    return J(0, 0, e, t - -c);
  }
  function u(t, e, n, r) {
    return J(0, 0, t, e - o);
  }
  return Array[i(-141, -126)][u(e, n)][u(r, a)](t, function (t) {
    return ("00" + (255 & t)[i(-131, -145)](16))[u(1156, 1164)](-2);
  })[i(-170, -s)]("");
}
function V(t) {
  var e = 607,
    n = 607,
    r = 643,
    a = 914,
    s = 657,
    o = 675,
    c = 668,
    i = 908,
    u = 1005,
    h = 904,
    f = 892;
  var l = new Uint8Array(t[p(883, 870, 915)]);
  function p(t, e, n, r) {
    return J(0, 0, n, t - u);
  }
  function g(t, e, n, r) {
    return Q(e, e - 369, r - i);
  }
  return Array[g(e, n, 609, r)][p(912, a, 914)][g(s, 700, o, c)](l, function (e, n, r) {
    var a, s;
    r[n] = t[(a = h, s = f, p(a - 23, s - 185, s))](n);
  }), F(l);
}
function Q(t, e, n, r) {
  return _et(n - -708, t);
}
function $(t) {
  var e = 720,
    n = 745,
    r = 780,
    a = 751,
    s = 143,
    o = 207,
    c = 212,
    i = 207,
    u = 731,
    h = 748,
    f = 170,
    l = 181,
    p = 730,
    g = 177,
    d = 192,
    v = 798,
    y = 855,
    b = 281,
    m = {};
  function x(t, e, n, r) {
    return J(0, 0, e, t - b);
  }
  m.xIaBb = function (t, e) {
    return t === e;
  }, m[k(e, n, r, a)] = function (t, e) {
    return t / e;
  }, m[x(170, s)] = function (t, e) {
    return t % e;
  };
  var _ = m;
  function k(t, e, n, r) {
    return J(0, 0, e, r - y);
  }
  var C,
    w = (C = new ArrayBuffer(2), new DataView(C).setInt16(0, 256, !0), _.xIaBb(new Int16Array(C)[0], 256));
  var z = Math[x(o, c)](_[x(177, i)](t, Math[k(0, u, 0, h)](2, 32))),
    D = _[x(f, l)](t, Math[k(0, p, 0, h)](2, 32));
  var B = new ArrayBuffer(8);
  var A = new DataView(B);
  return w ? (A[x(192, g)](0, D, w), A[x(d, 220)](4, z, w)) : (A[k(0, v, 0, 766)](0, z, w), A.setUint32(4, D, w)), new Uint8Array(B);
}
function tt(t) {
  return F($(t));
}
function _et(t, e) {
  var n = U();
  return _et = function et(e, r) {
    var a = n[e -= 414];
    if (void 0 === _et.pseYDp) {
      _et.zaSvvP = function (t) {
        var e = "",
          n = "";
        for (var _n7, _r5, _a3 = 0, _s2 = 0; _r5 = t.charAt(_s2++); ~_r5 && (_n7 = _a3 % 4 ? 64 * _n7 + _r5 : _r5, _a3++ % 4) ? e += String.fromCharCode(255 & _n7 >> (-2 * _a3 & 6)) : 0) _r5 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(_r5);
        for (var _t9 = 0, _r6 = e.length; _t9 < _r6; _t9++) n += "%" + ("00" + e.charCodeAt(_t9).toString(16)).slice(-2);
        return decodeURIComponent(n);
      }, t = arguments, _et.pseYDp = !0;
    }
    var s = e + n[0],
      o = t[s];
    return o ? a = o : (a = _et.zaSvvP(a), t[s] = a), a;
  }, _et(t, e);
}
function nt(t) {
  var e = {},
    n = ["random", "v"];
  function r(r, a) {
    (1 === t && n.includes(r) || 0 === t) && (e[r] = a());
  }
  return r("random", function (t) {
    return d({
      size: 10,
      dictType: "max",
      customDict: null
    });
  }), r("v", function (t) {
    return S;
  }), e;
}
var rt = {};
function at(t) {
  var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return rt = rt || {}, rt[t] = rt[t] || ("function" == typeof (n = e) ? n() : n);
  var n;
}
function st(t, e, n, r) {
  return _ot(t - 264, e);
}
function _ot(t, e) {
  var n = it();
  return _ot = function ot(e, r) {
    var a = n[e -= 478];
    if (void 0 === _ot.VhlBbQ) {
      _ot.SwVGum = function (t) {
        var e = "",
          n = "";
        for (var _n8, _r7, _a4 = 0, _s3 = 0; _r7 = t.charAt(_s3++); ~_r7 && (_n8 = _a4 % 4 ? 64 * _n8 + _r7 : _r7, _a4++ % 4) ? e += String.fromCharCode(255 & _n8 >> (-2 * _a4 & 6)) : 0) _r7 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(_r7);
        for (var _t10 = 0, _r8 = e.length; _t10 < _r8; _t10++) n += "%" + ("00" + e.charCodeAt(_t10).toString(16)).slice(-2);
        return decodeURIComponent(n);
      }, t = arguments, _ot.VhlBbQ = !0;
    }
    var s = e + n[0],
      o = t[s];
    return o ? a = o : (a = _ot.SwVGum(a), t[s] = a), a;
  }, _ot(t, e);
}
function ct(t, e, n, r) {
  return _ot(n - 619, r);
}
function it() {
  var t = ["teDNtgC", "x3n0zq", "x002wt9KDMzona", "w3bHCMfTCY1ZAq", "CwXXB2O", "Bg9N", "CYWGDg9Rzw46", "zMLSDgvY", "sgvwyui", "yxbWBhK", "t1Lhzhu", "zw1WDhKGywz0zq", "q09syuu", "DvLwr2K", "CNHLt24", "C29YDa", "Aw5WDxq9", "suDoqvrvuKvFrG", "nZq4ntzbvu9wCMq", "BMDLCNbYAw50ia", "EK9jz1O", "sgD1DuG", "BwfW", "lhrVA2vUpq", "lcbFBg9HzgvKxW", "r0vorvjbvevFuW", "A2vUt25JzsbRzq", "nde1ndfPwff2ANm", "z2v0vg9Rzw4", "x19Yzxf1zxn0ra", "AwDUyxr1CMuGzG", "ovjRD1zlvq", "B1Hmvhi", "z2vUzxjHDguGCW", "BM90igeGCgXHAq", "C2u9", "y29Uy2f0", "C3vJy2vZCW", "CIbLEgnSDwrPBG", "nZGYnZm3ou5jDKfmuq", "AM9PBG", "qNP3zLO", "ihjLC3vSDdO", "EhqGDgLTzs4", "CgfYyw1Zu3rY", "zw1WDhK", "y29Kzq", "uKvrvuvtvf9utW", "mfznrLTy", "ig5HBwuU", "B3rLigzHAwW6", "DgfUy2uGD2L0Aa", "mZjiwxbdwMS", "wxHgv3i", "yLDUqMe", "BgvKoG", "B3rLihn0yxj0ia", "CNqUihbHCMfTCW", "zw5JCNLWDa", "zwX5", "y2HHCKf0", "qKT5ANq", "yxbWswqGAxmGCG", "EgzHrfK", "BIbVyMPLy3q", "zxHWCMvZCYbMyq", "mcfa", "C2LNBIGPihn0yq", "A3fxCgy", "Dg9tDhjPBMC", "ze1QDxi", "BwfPBI5ZAwDUiW", "rezxBNy", "A1rvu0e", "DgHLBG", "CgfYC2u", "Ahr0Chm6lY9Jyq", "x19Nzw5tAwDUla", "y3jLyxrLigLUCW", "mJG0mdCYndDtBNfZrNu", "te1AqMq", "A2vUt25Jzq", "ELzmvxq", "ChmGz2v0rNaSia", "x1bbuKfnuW", "BgvJDd0", "zgf0yq", "x3rPBwvVDxq", "zNz0y0u", "BIWGDg9Rzw46", "ndG3mZe0nfzuvvzguq", "BM93", "x2v4DhjHy3rlzq", "uKf2zu4", "qxzit0u", "z2LmzKe", "ExL5Eu1nzgrOAa", "CgfYyw1ZigLZia", "y2vZCY4GCMvZDq", "vxbZAhi", "qvbqsurFqujtrq", "icXZAwDUigvSyq", "zYaIDw5ZywzLiG", "y3r1CY5Qzc5JBW", "AwXLza", "B3rLigvUDKnVBa", "zxbZ", "zw5JB2rL", "vuPvs3a", "zNa6", "EufSz29YAxrOBq", "BdfMBa", "x2rLyNvN", "ChmGz2vUtg9Jyq", "BwvZC2fNzq", "C3rHBMrIEv9HBa", "C2LNBIGPigzHAq", "vg9Rzw4", "x2DLBMvYyxrLsW", "y2f0y2G", "x3nPz24", "x2zPBMDLCNbYAq", "mLfXExLXza", "D2PAreq", "mJuWEgP4A3Hx", "wxzxAwC", "rKDKyLC", "AdvZDa", "DgLTzw91Da", "BeL4CvC", "z25Dia", "DxnLignHy2HLoG", "C2LNBIGPihn1yW", "ue93C2e", "lcb0ExbLoG", "igTLEtO", "v3v2De4", "quLmruq", "BvnWAfe", "vu5tsuDoqujmrq", "x3rVA2vU", "C2LNBG", "rfbxv00", "Bfrllcb0B2TLBG", "x29UuMvXDwvZDa", "EezgzvO", "C2v0DgLUz3m", "D0PzDKK", "B3rLihjLC3bVBG", "y2LWAgvYDgv4Da", "C2f2zvrVA2vU", "A2vUrNjVBvjLBq", "svjpzeG", "nc43", "lgTLEt0", "y2fJAgvZoG", "wePSDw8", "x2XVzW", "CMvXDwvZDcbMAq", "Bs9Yzxf1zxn0xW", "A2vUigzHAwXLza", "CYnS", "x19Nzw5lzxKSia", "C2XPy2u", "C2LNBIbLBNzdBW", "x3zLCNnPB24", "ihrPBwvVDxq9", "x3n0AW", "CNzLzcbWyxjHBq", "DuXqELi", "C3rYAw5NAwz5", "CMvXDwvZDcb0BW", "Cg9ZDa", "B3rL", "x29Uu2LNBG", "x3jLCxvLC3ruBW", "CMvZDwX0", "zxjYB3i", "mZG0ndmZBNzJBLL6", "Be1jBMm", "p1nqs3C1", "z2v0rNa", "x2fWCeLK", "ug5qsLK", "ChmGz2v0vg9Rzq", "x2DLDeHHC2G", "zxf1AxjLza", "BgXLy3q9", "mJm3nZCWmhznvg9pqW", "CgfYyw1ZignVBG", "CLzSENm", "A2v5", "ELrIswO", "DMfSDwu", "x3jLCxvLC3rezq"];
  return (it = function it() {
    return t;
  })();
}
!function (t, e) {
  var n = 180,
    r = 285,
    a = 390,
    s = 240,
    o = 189,
    c = 238,
    i = 283,
    u = 325,
    h = 166,
    f = 127,
    l = 410,
    p = 68,
    g = 24,
    d = 177,
    v = 193,
    y = 728;
  function b(t, e, n, r) {
    return _ot(e - -y, r);
  }
  function m(t, e, n, r) {
    return _ot(t - -836, n);
  }
  var x = it();
  for (;;) try {
    if (745958 === -parseInt(b(0, -78, 0, -158)) / 1 * (parseInt(m(-242, 0, -n)) / 2) + parseInt(b(0, -229, 0, -r)) / 3 * (-parseInt(m(-312, 0, -a)) / 4) + parseInt(m(-s, 0, -o)) / 5 * (parseInt(b(0, -c, 0, -i)) / 6) + -parseInt(m(-u, 0, -337)) / 7 + parseInt(b(0, -h, 0, -f)) / 8 * (-parseInt(m(-333, 0, -l)) / 9) + -parseInt(b(0, -p, 0, -g)) / 10 + parseInt(b(0, -d, 0, -v)) / 11) break;
    x.push(x.shift());
  } catch (t) {
    x.push(x.shift());
  }
}();
var ut = exports.default = /*#__PURE__*/function (_st, _st2, _ref5, _ref6, _ct, _ct2, _ref7, _ref8) {
  function ut() {
    var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    _classCallCheck2(this, ut);
    var e = 142,
      n = 178,
      r = 115,
      a = 69,
      s = 38,
      o = 33,
      c = 94,
      i = 1183,
      u = 1231,
      h = 1115,
      f = 1194,
      l = 183,
      p = 128,
      g = 138,
      d = 59,
      v = 82,
      y = 121,
      b = 46,
      x = 71,
      k = 130,
      C = 1226,
      w = 242,
      z = 156,
      D = 1247,
      B = 25,
      A = 1277,
      I = 1131,
      S = 1160,
      L = 30,
      q = 58,
      M = 1074,
      W = 256,
      H = 164,
      j = 1248,
      K = 1169,
      E = 239,
      G = 169,
      O = 95,
      N = 101,
      P = 1165,
      J = 98,
      R = 1185,
      Z = 1195,
      U = 1196,
      X = 610,
      Y = 687,
      T = {
        AvHOE: function AvHOE(t, e) {
          return t(e);
        },
        XJluo: function XJluo(t, e) {
          return t(e);
        },
        rVlzs: F(-57, -62),
        bWnBa: F(-e, -n)
      };
    function F(t, e, n, r) {
      return _ot(e - -Y, t);
    }
    t = Object.assign({}, ut[F(-r, -a)], t);
    var _t11 = t,
      V = _t11.appId,
      Q = _t11.preRequest,
      $ = _t11.debug,
      tt = _t11.timeout,
      et = _t11.onSign,
      nt = _t11.onRequestToken,
      rt = _t11.onRequestTokenRemotely;
    var at;
    function st(t, e, n, r) {
      return _ot(r - X, t);
    }
    this._appId = null == (at = V) ? "" : String(at), !this[F(-4, -33)] && console[F(4, -s)]("Invalid value of settings.appId:", V), this._token = null, this[F(-24, -c) + "nt"] = null, this[st(i, u, h, f)] = T.AvHOE(Boolean, $), this[F(-l, -p)] = T[F(-g, -d)](Number, tt), this._onSign = T[F(-v, -y)](_, et) ? et : m, this[F(-b, -x) + st(1231, 0, 0, 1199)] = T[F(-k, -d)](_, nt) ? nt : m, this[st(1221, 0, 0, C) + "TokenRemot" + F(-w, -z)] = _(rt) ? rt : m, this[st(1216, 0, 0, D)] = T[F(-85, -B)], this[st(A, 0, 0, 1239)](st(I, 0, 0, S) + "tance with appId=" + this[F(44, -o)]), this[F(L, -q)](st(M, 0, 0, S) + F(-W, -H) + st(1210, 0, 0, j) + this[st(1157, 0, 0, K)] + "s");
    var ct = {};
    ct[F(-E, -G)] = 0, ct[F(-O, -N)] = T[st(1229, 0, 0, 1136)], this[st(P, 0, 0, 1226) + F(-89, -J)](ct);
    var it = {};
    it[st(R, 0, 0, 1128)] = 200, it[st(Z, 0, 0, U)] = "", this[F(-130, -71) + "TokenRemotely"](it);
  }
  return _createClass2(ut, [{
    key: _st,
    value: function value(t) {
      var _this = this;
      var e = 1459,
        n = 1548,
        r = 1527,
        a = 1380,
        s = 1313,
        o = 1317,
        c = 602,
        i = 649,
        u = 1351,
        h = 1321,
        f = 1350,
        l = 1355,
        p = 1278,
        g = 621,
        d = 572,
        v = 666,
        y = 603,
        b = 253,
        m = 293,
        x = 218,
        _ = 140,
        k = 305,
        C = 316,
        w = 246,
        z = 305,
        D = 290,
        B = 276,
        A = 468,
        I = 24,
        S = 128,
        L = 4,
        q = 82,
        M = 942,
        W = 889,
        H = 946,
        j = 796,
        K = 925,
        E = 855,
        G = 855,
        N = 48,
        P = 130,
        J = 44,
        R = 95,
        Z = 37,
        U = 18,
        X = 26,
        Y = 88,
        T = 16,
        F = 1339,
        V = 562,
        Q = 595,
        $ = 528,
        tt = {};
      function et(t, e, n, r) {
        return st(t - $, n);
      }
      function nt(t, e, n, r) {
        return st(t - -189, e);
      }
      tt.dTSzq = function (t, e) {
        return t - e;
      }, tt[et(e, n, r)] = et(a, s, o) + nt(c, i), tt.DrCTl = function (t, e) {
        return t == e;
      }, tt.fRwtW = et(1331, 0, u) + et(h, 0, f) + ":";
      var rt = tt;
      this._log(rt.fRwtW, t);
      var at = Date[et(l, 0, p)]();
      return Promise.resolve().then(function () {
        return _this[(e = V, n = Q, et(e - -822, 0, n))](t);
        var e, n;
      })[nt(g, d)](function (t) {
        function e(t, e, n, r) {
          return et(n - -507, 0, r);
        }
        _this[r(I, S, L, q)](e(M, 949, W, H) + e(j, K, E, G) + "lt:" + JSON[r(N, P, J, R)](t) + r(-Z, 45, -U, X) + "psed time=" + rt.dTSzq(Date[r(12, -26, Y, T)](), at) + "ms");
        var n = {};
        function r(t, e, n, r) {
          return et(r - -F, 0, n);
        }
        return n.code = 0, _this._onSign(n), t;
      })[nt(v, y)](function (e) {
        var n = 385;
        function r(t, e, n, r) {
          return nt(t - -A, n);
        }
        function a(t, e, r, a) {
          return nt(r - -n, e);
        }
        return _this._log(rt.LGgLg, e), _this[r(b, 0, m)]({
          code: rt.DrCTl(e.id, null) ? O[r(x, 0, _) + a(k, C, w)] : e.id,
          message: e[a(z, D, B)]
        }), t;
      });
    }
  }, {
    key: _st2,
    value: function value() {
      var t = 1053,
        e = 335,
        n = 353,
        r = 265,
        a = 372,
        s = 295,
        o = 971,
        c = 1055,
        i = 456,
        u = 487,
        h = 509,
        f = 119,
        l = 1556,
        p = {};
      function g(t, e, n, r) {
        return ct(0, 0, t - -l, r);
      }
      function d(t, e, n, r) {
        return st(r - f, e);
      }
      p[g(-372, 0, 0, -457)] = d(0, 1089, 0, t) + g(-e, 0, 0, -422);
      var v = p;
      if (this[g(-n, 0, 0, -r)]) {
        var _t12 = v[g(-a, 0, 0, -s)],
          _e7 = function (t, e) {
            e = e || 0;
            var n = t.length - e;
            var r = new Array(n);
            for (; n--;) r[n] = t[n + e];
            return r;
          }(arguments);
        console[d(0, o, 0, c)][g(-i, 0, 0, -u)](console, [_t12][g(-429, 0, 0, -h)](_e7));
      }
    }
  }, {
    key: _ref5,
    value: function value() {
      var _this2 = this;
      var t = 18,
        e = 56,
        n = 983,
        r = 923,
        a = 1003,
        s = 40,
        o = 983,
        c = 974,
        i = 176,
        u = 184,
        h = 1037,
        f = 1104,
        l = 974,
        p = 8,
        g = 214,
        d = 182,
        v = 1013,
        y = 939,
        b = 1064,
        m = 1035,
        x = 954,
        _ = 936,
        k = 1023,
        C = 229,
        w = 747,
        z = 727,
        D = 736,
        B = 789,
        A = 458,
        I = 426,
        S = 426,
        L = 1064;
      function q(t, e, n, r) {
        return ct(0, 0, r - -L, n);
      }
      var M = {
          BKyjt: function BKyjt(t, e, n) {
            return t(e, n);
          },
          uYVGi: q(0, 0, 86, 98) + q(0, 0, t, e) + j(968, 871, n)
        },
        W = M[j(r, 853, a)](at, M[q(0, 0, 138, s)], {});
      var H = "getToken_" + this[j(o, c, 1005) + "nt"] + "_" + this._appId;
      if (this[q(0, 0, i, u)](j(h, f, l) + q(0, 0, p, 53) + "y:" + H + (q(0, 0, 45, 51) + q(0, 0, g, d)) + !!W[H]), W[H]) return W[H];
      function j(t, e, n, r) {
        return ct(0, 0, t - -C, n);
      }
      return W[H] = this["_requestTo" + j(v, y, b) + j(m, x, 1051)]()[j(_, 883, k)](function (t) {
        var e = 549;
        function n(t, n, r, a) {
          return q(0, 0, r, n - e);
        }
        var r;
        !t && (_this2._log(n(0, w, z) + n(0, D, B) + n(0, 711, 737) + H + ", retry ne" + j((r = A) - -447, r - S, I)), delete W[H]);
      }), W[H];
    }
  }, {
    key: "_requestDeps",
    value: function _requestDeps() {
      var _this3 = this;
      var t = 1219,
        e = 1096,
        n = 1167,
        r = 1170,
        a = 1086,
        s = 1103,
        o = 1157,
        c = 1149,
        i = 1116,
        u = 1152,
        h = 1206,
        f = 1104,
        l = 1108,
        p = 988,
        g = 1056,
        d = 1115,
        v = 1082,
        y = 1107,
        b = 1099,
        x = 1094,
        _ = 22,
        k = 93,
        C = 71,
        w = 13,
        z = 1203,
        D = 1206,
        B = 1155,
        A = 4,
        I = 48,
        S = 90,
        L = 107,
        q = 81,
        M = 38,
        W = 59,
        H = 7,
        j = 90,
        E = 179,
        O = 1026,
        N = 1081,
        P = 171,
        J = 176,
        R = 211,
        U = 881,
        X = 1141,
        Y = {
          giLfA: T(2, 81, 3, 143),
          fvtcE: Q(1109, t, e, n) + Q(1052, 1014, r, a) + Q(s, o, c, i) + ":",
          UJUKp: function UJUKp(t, e, n) {
            return t(e, n);
          }
        };
      function T(t, e, n, r) {
        return ct(0, 0, e - -X, r);
      }
      var F = K[Q(u, h, f, 1154)]();
      this._fingerprint = F.v, this._log("_requestDe" + Q(l, 1109, p, g) + Q(992, 1104, d, v) + this[Q(1165, y, b, x) + "nt"] + T(0, 84, 0, 5) + F.t);
      var V = G[T(0, -_, 0, -k)](this[T(0, C, 0, -w) + "nt"], this[Q(z, 1242, D, B)]);
      function Q(t, e, n, r) {
        return st(r - 237, t);
      }
      this._log(T(0, 144, 0, 114) + Q(1182, 0, 0, o) + T(0, 39, 0, A), V, Y[T(0, 45, 0, -I)], !!V), V ? this[T(0, j, 0, E)] = V : (this[T(0, S, 0, 50)] = Z(), this[T(0, L, 0, q)](Y[T(0, M, 0, -W)], this[T(0, S, 0, H)]), Y[Q(O, 0, 0, N)](setTimeout, function (t) {
        function e(t, e, n, r) {
          return Q(t, 0, 0, n - -U);
        }
        _this3[e(P, 0, 267) + e(J, 0, 173)]()[e(180, 0, R)](m);
      }, 0));
    }
  }, {
    key: _ref6,
    value: function value() {
      var _this4 = this;
      var t = 284,
        e = 211,
        n = 143,
        r = 277,
        a = 915,
        s = 925,
        o = 349,
        c = 372,
        i = 267,
        l = 361,
        p = 328,
        g = 930,
        d = 841,
        v = 814,
        y = 798,
        b = 735,
        m = 791,
        x = 199,
        _ = 209,
        k = 227,
        w = 823,
        z = 779,
        D = 834,
        A = 720,
        I = 303,
        L = 247,
        q = 275,
        M = 287,
        W = 219,
        H = 731,
        j = 795,
        K = 746,
        E = 209,
        O = 200,
        N = 206,
        P = 809,
        J = 819,
        R = 792,
        Z = 957,
        U = 862,
        X = 836,
        Y = 758,
        T = 806,
        F = 905,
        V = 906,
        Q = 837,
        $ = 843,
        tt = 846,
        et = 855,
        rt = 794,
        at = 906,
        ot = 283,
        it = 273,
        _ut = 770,
        ht = 835,
        ft = 765,
        lt = 345,
        pt = 320,
        gt = 400,
        dt = 789,
        vt = 746,
        yt = 337,
        bt = 373,
        mt = 308,
        xt = 672,
        _t = 797,
        kt = 700,
        Ct = 662,
        wt = 271,
        zt = 229,
        Dt = 837,
        Bt = 812,
        At = 216,
        It = 179,
        St = 675,
        Lt = 845,
        qt = 771,
        Mt = 726,
        Wt = 754,
        Ht = 737,
        jt = 799,
        Kt = 824,
        Et = 32,
        Gt = 22,
        Ot = 22,
        Nt = 45,
        Pt = 54,
        Jt = 199,
        Rt = 16,
        Zt = 68,
        Ut = 55,
        Xt = 61,
        Yt = 924,
        Tt = 956,
        Ft = 948,
        Vt = 768,
        Qt = 843,
        $t = 938,
        te = 890,
        ee = 769,
        ne = 746,
        re = 826,
        ae = 29,
        se = 6,
        oe = 48,
        ce = 38,
        ie = 19,
        ue = 3,
        he = 990,
        fe = 892,
        le = 59,
        pe = 871,
        ge = 858,
        de = 1469,
        ve = {
          vqoHh: function vqoHh(t, e, n) {
            return t(e, n);
          },
          CORaE: _e(733, 705, 766, 764),
          kTUSA: me(-t, -e, -202),
          xfaDY: me(-n, -r, -203) + _e(a, 734, 831, s) + "ote succes" + me(-343, -o, -c),
          aPmBy: "_requestTokenFromRem" + me(-i, -l, -p),
          lMInc: function lMInc(t, e) {
            return t(e);
          },
          dMjur: _e(858, g, d, v),
          zOIgZ: _e(y, b, m, 774),
          pIajw: "_requestTo" + me(-x, -_, -k) + _e(w, z, 736, 676) + "request.",
          BzwfZ: _e(839, D, 756, A) + me(-I, -L, -q) + me(-M, -e, -W) + _e(769, H, j, K) + "go",
          qlqoj: me(-E, -O, -N)
        };
      var ye = ve[_e(P, J, 859, R)](nt, 0);
      ye.ai = this[_e(Z, 825, U, X)], ye.fp = this[_e(822, Y, 801, T) + "nt"];
      var be = JSON[_e(863, 882, 850, F)](ye, null, 2);
      function me(t, e, n, r) {
        return ct(0, 0, n - -de, e);
      }
      this[_e(K, V, Q, 770)](_e($, tt, et, 888) + _e(rt, s, 831, at) + me(0, -ot, -it) + _e(_ut, ht, ft, 757) + be);
      var xe = f[me(0, -lt, -pt)](be, u[me(0, -gt, -I)](["wm", _e(dt, 828, vt, A), "w-", ve[me(0, -bt, -mt)], ve[_e(xt, _t, kt, Ct)], "o("][_e(736, 766, 720, 670)]("")), {
        iv: u.parse(["01", "02", "03", "04", "05", "06", "07", "08"][me(0, -wt, -338)](""))
      });
      function _e(t, e, n, r) {
        return st(n - -56, r);
      }
      var ke = h[me(0, -280, -wt)](xe[me(0, -161, -zt)]);
      return this[_e(0, 0, Dt, Bt)](ve.pIajw), function () {
        for (var _len = arguments.length, t = new Array(_len), _key = 0; _key < _len; _key++) {
          t[_key] = arguments[_key];
        }
        var e = t[0],
          n = t[1],
          r = t[2],
          a = t[3];
        return new Promise(function (t) {
          if (B && "function" != typeof B.request) return void t({
            code: 1e4,
            message: "ctx.request is not a function"
          });
          var s = setTimeout(function () {
            t({
              code: 8e3,
              message: "timeout"
            });
          }, 1e3 * r);
          B.request({
            method: n,
            url: e,
            header: {
              "content-type": "application/json"
            },
            data: a,
            success: function success(e) {
              e.statusCode >= 200 && e.statusCode < 300 ? t(e) : t({
                code: -1,
                message: "bad request, httpStatusCode=".concat(e.statusCode)
              });
            },
            fail: function fail(e) {
              t({
                code: 8001,
                message: "bad request, ".concat(JSON.stringify(e))
              });
            },
            complete: function complete() {
              clearTimeout(s);
            }
          });
        });
      }(ve[me(0, -392, -yt)], ve[me(0, -At, -It)], this[_e(0, 0, 767, St)], {
        version: this[_e(0, 0, Lt, 811)],
        platform: "applet",
        timestamp: Date[_e(0, 0, qt, Mt)](),
        appId: this._appId,
        fp: this[_e(0, 0, 801, 824) + "nt"],
        expandParams: ke,
        fv: S
      })[_e(0, 0, Wt, Ht)](function (t) {
        var e = 276,
          n = t[r(-Rt, -30)] || {
            status: t[r(-56, -Zt)],
            message: t.message
          };
        function r(t, n, r, a) {
          return me(0, n, t - e);
        }
        _this4[r(Ut, Xt)]("_requestTokenFromRem" + s(Yt, Tt, Ft, 956) + s(Vt, Qt, $t, te) + JSON.stringify(n));
        var a = ve.vqoHh(C, n, [ve[s(ee, 820, ne, re)], ve[r(-ae, se)], "tk"]);
        function s(t, e, n, r) {
          return _e(0, 0, e - 128, r);
        }
        return a ? (G[r(oe, -ce)](_this4[r(ie, -ue) + "nt"], _this4[s(0, he, 0, fe)], a), _this4[r(Ut, le)](ve[s(0, pe, 0, ge)], a), a) : null;
      })[_e(0, 0, jt, Kt)](function (t) {
        function e(t, e, n, r) {
          return me(0, n, e - Jt);
        }
        return _this4[e(Et, -Gt, -Ot)](ve.aPmBy, JSON[e(-Nt, -9, -Pt)](t)), null;
      });
    }
  }, {
    key: _ct,
    value: function value(t) {
      var e = 771,
        n = 876,
        r = 833,
        a = 819,
        o = 757,
        c = 915,
        p = 775,
        g = 849,
        d = 912,
        v = 979,
        y = 898,
        m = 830,
        x = 119,
        _ = 107,
        k = 146,
        C = 114,
        w = 880,
        z = 953,
        B = 854,
        A = 742,
        I = 922,
        S = 834,
        L = 890,
        q = 920,
        M = 847,
        W = 982,
        H = 865,
        j = 946,
        K = 882,
        E = 59,
        G = 86,
        P = 79,
        J = 871,
        R = 858,
        Z = 828,
        U = 823,
        X = 886,
        Y = 980,
        T = 931,
        F = 127,
        V = 124,
        Q = 184,
        $ = 160,
        tt = 115,
        et = 88,
        rt = 110,
        at = 2,
        ot = 95,
        it = 811,
        _ut2 = 798,
        ht = 711,
        ft = 804,
        lt = 101,
        pt = 161,
        gt = 43,
        dt = 24,
        vt = 954,
        yt = 965,
        bt = 862,
        mt = 895,
        xt = 961,
        _t = 795,
        kt = 899,
        Ct = 782,
        wt = 777,
        zt = 815,
        Dt = 992,
        Bt = 892,
        At = 905,
        It = 947,
        St = 801,
        Lt = 41,
        qt = 10,
        Mt = 1,
        Wt = 157,
        Ht = 943,
        jt = 810,
        Kt = 28,
        Et = 73,
        Gt = 78,
        Ot = 51,
        Nt = 964,
        Pt = 968,
        Jt = 4,
        Rt = 32,
        Zt = 839,
        Ut = 836,
        Xt = 869,
        Yt = 56,
        Tt = 45,
        Ft = 924,
        Vt = 14,
        Qt = 77,
        $t = 44,
        te = 77,
        ee = 76,
        ne = 159,
        re = 936,
        ae = 865,
        se = 923,
        oe = 14,
        ce = 68,
        ie = 80,
        ue = 53,
        he = 136,
        fe = 30,
        le = 54,
        pe = 39,
        ge = 5,
        de = 731,
        ve = 870,
        ye = 838,
        be = 813,
        me = 743,
        xe = 69,
        _e = 92,
        ke = 11,
        Ce = 14,
        we = 22,
        ze = 96,
        De = 70,
        Be = 864,
        Ae = 938,
        Ie = 927,
        Se = 1017,
        Le = 824,
        qe = 1003,
        Me = 51,
        We = 17,
        He = 949,
        je = 972,
        Ke = 808,
        Ee = 843,
        Ge = 826,
        Oe = 11,
        Ne = 5,
        Pe = 48,
        Je = 37,
        Re = 75,
        Ze = 38,
        Ue = 890,
        Xe = 934,
        Ye = 847,
        Te = 795,
        Fe = 865,
        Ve = 925,
        Qe = 927,
        $e = 832,
        tn = 716,
        en = 793,
        nn = 786,
        rn = 884,
        an = 791,
        sn = 857,
        on = 903,
        cn = 38,
        un = 49,
        hn = 22,
        fn = 895,
        ln = 888,
        pn = 810,
        gn = 802,
        dn = 2,
        vn = 60,
        yn = 65,
        bn = 87,
        mn = 24,
        xn = 857,
        _n = 817,
        kn = 774,
        Cn = 917,
        wn = 914,
        zn = 16,
        Dn = 923,
        Bn = 829,
        An = 49,
        In = 125,
        Sn = 48,
        Ln = 103,
        qn = 97,
        Mn = 83,
        Wn = 930,
        Hn = 82,
        jn = 84,
        Kn = 59,
        En = 26,
        Gn = 49,
        On = 896,
        Nn = 67,
        Pn = 853,
        Jn = 48,
        Rn = 995,
        Zn = 950,
        Un = 30,
        Xn = 42,
        Yn = 121,
        Tn = 994,
        Fn = 912,
        Vn = 1037,
        Qn = 942,
        $n = 974,
        tr = 952,
        er = 126,
        nr = 64,
        rr = 1161,
        ar = 49,
        sr = {
          PnPJY: function PnPJY(t, e) {
            return t(e);
          },
          rxeOn: "params is " + ur(e, n, r, a) + ur(o, c, p, g),
          wJYvI: ur(836, d, v, 882) + ur(y, 814, 858, m),
          wjZDD: Cr(x, _, k, C) + "tains rese" + ur(w, 1031, 888, z) + ur(B, A, I, S),
          sjjCw: ur(755, L, q, M) + ur(1067, W, 1002, 971),
          DPWWM: ur(966, H, j, K) + Cr(-E, -G, 37, -P) + ur(J, R, Z, U) + ur(X, Y, T, 887) + " params",
          YvWig: Cr(F, V, Q, $) + Cr(-22, -4, -tt, 74),
          OYGdu: Cr(et, rt, at, ot) + ur(it, _ut2, ht, ft) + "failed",
          HeVaB: Cr(lt, pt, gt, dt) + "ken failed",
          Upshr: function Upshr(t, e, n) {
            return t(e, n);
          },
          YxFWr: function YxFWr(t, e) {
            return t + e;
          },
          DFWnv: ur(906, vt, y, yt),
          oXLTr: function oXLTr(t, e) {
            return t + e;
          },
          tyXKX: "algorithm " + ur(760, bt, mt, 850) + ur(800, xt, 978, 889),
          kqWpf: ur(795, L, _t, 818) + ur(kt, Ct, wt, zt) + "ailed",
          bbfzG: function bbfzG(t, e) {
            return t + e;
          },
          lIxqW: function lIxqW(t, e) {
            return t + e;
          },
          zVLUt: function zVLUt(t, e) {
            return t + e;
          },
          mSphQ: ur(Dt, Bt, At, It) + ur(852, 722, 774, St),
          LMZBd: ",express=",
          haoRx: Cr(-47, -Lt, -39, -85),
          HguuH: Cr(84, -qt, -Mt, Wt),
          WuvtN: function WuvtN(t, e) {
            return t(e);
          },
          IROdH: function IROdH(t, e) {
            return t + e;
          },
          XkPve: ur(Ht, jt, 813, 862) + Cr(-Kt, -Et, -Gt, Ot)
        };
      if (!sr[ur(905, Nt, 1001, Pt)](D, t)) throw new N(O[Cr(69, tt, -Jt, Rt) + ur(Zt, 850, Ut, Xt)], sr[Cr(-Yt, -106, -Tt, -129)]);
      if (D(or = t) && !Object.keys(or).length) throw new N(O[ur(g, m, M, Ft) + Cr(Vt, Qt, $t, 106)], sr[Cr(te, ee, ne, 173)]);
      var or;
      if (function (t) {
        var e = Object.keys(t);
        for (var _t13 = 0; _t13 < e.length; _t13++) {
          var _n9 = e[_t13];
          if (b.indexOf(_n9) >= 0) return !0;
        }
        return !1;
      }(t)) throw new N(O[ur(re, ae, se, 924) + Cr(oe, -ce, ie, 23)], sr[Cr(ue, he, lt, -oe)]);
      if (!this._appId) throw new N(O[Cr(fe, le, -pe, ge) + "NT"], sr.sjjCw);
      var cr = Object.keys(t)[ur(p, de, ve, 800)]().map(function (e) {
        return {
          key: e,
          value: t[e]
        };
      })[ur(ye, be, me, 792)](function (t) {
        return function (t) {
          var e = _typeof2(t);
          return "number" === e && !isNaN(t) || "string" === e || "boolean" === e;
        }(t[Cr(123, 173, 132, 79)]);
      });
      if (0 === cr.length) throw new N(O[Cr(xe, _e, 156, ke) + Cr(Ce, -we, ze, -De)], sr[ur(835, Be, Ae, Ie)]);
      this[ur(Se, 924, 984, 979) + "ps"]();
      var ir = nt(1);
      function ur(t, e, n, r) {
        return st(r - ar, t);
      }
      ir.fp = this[ur(Le, 880, Dt, 906) + "nt"];
      var hr = JSON[ur(qe, 0, 0, 955)](ir, null, 2);
      this[Cr(87, Jt, Me, 134)](Cr(94, We, 82, xe) + ur(He, 0, 0, je) + hr);
      var fr = f[ur(Ke, 0, 0, Ee)](hr, u[ur(Ge, 0, 0, 860)](sr[Cr(55, 108, Oe, -12)]), {
        iv: u[Cr(Ne, Et, -26, -Pe)](["01", "02", "03", "04", "05", "06", "07", "08"].join(""))
      });
      var lr = h[Cr(Je, Re, -Ze, 115)](fr[ur(Ue, 0, 0, Xe)]);
      var pr = this._appId,
        gr = this._fingerprint,
        dr = this._token;
      if (!this._fingerprint) throw new Error(sr[ur(Ye, 0, 0, Te)]);
      if (!this[ur(983, 0, 0, Ve)]) throw new N(O[ur(Qe, 0, 0, $e) + "KEN_FAILED"], sr[ur(tn, 0, 0, en)]);
      var vr = Date[ur(ve, 0, 0, 876)]();
      var yr = sr[ur(nn, 0, 0, rn)](l, vr, ur(en, 0, 0, 881) + "mmssSSS");
      var br = sr[ur(an, 0, 0, ye)](yr, "22"),
        mr = sr[ur(817, 0, 0, sn)],
        xr = sr[ur(902, 0, 0, ye)](sr[ur(on, 0, 0, ye)](sr.oXLTr(sr[Cr(-cn, -un, 32, hn)](dr, gr), br), pr), mr);
      var _r = this["_extractKe" + ur(813, 0, 0, fn) + "Express"](dr);
      if (!_r) throw new Error(sr.tyXKX);
      var kr = this._generateKey(xr, _r, dr);
      if (!kr) {
        var _t14 = {};
        throw _t14.token = dr, new N(O[ur(ln, 0, 0, pn) + ur(856, 0, 0, gn) + "AILED"], sr[Cr(-dn, vn, De, -yn)], _t14);
      }
      function Cr(t, e, n, r) {
        return ct(0, 0, t - -rr, r);
      }
      this[Cr(bn, 0, 0, mn)](sr[ur(xn, 0, 0, _n)](sr.bbfzG(sr[ur(kn, 0, 0, _n)](sr.YxFWr(sr[ur(Cn, 0, 0, wn)](sr[Cr(12, 0, 0, zn)](sr[ur(Pt, 0, 0, Dn)], xr), sr[ur(Bn, 0, 0, Fe)]), _r), sr.haoRx), dr) + sr[Cr(-An, 0, 0, -In)], kr));
      var wr = cr[Cr(-Sn, 0, 0, -Ln)](function (t) {
        return t.key + ":" + t[ur(1004, 0, 0, 978)];
      })[Cr(-fe, 0, 0, -Mn)]("&");
      var zr;
      try {
        zr = sr[ur(Wn, 0, 0, 921)](s, sr[Cr(Hn, 0, 0, jn)](sr[Cr(Kn, 0, 0, -En)](kr, wr), kr)).toString(i);
      } catch (t) {
        var _e8 = {};
        throw _e8.token = dr, new N(O[Cr(-45, 0, 0, Gn) + ur(On, 0, 0, gn) + Cr(Nn, 0, 0, he)], sr[ur(834, 0, 0, Pn)], _e8);
      }
      var Dr = cr[Cr(-Jn, 0, 0, -45)](function (t) {
          return t[Cr(121, 0, 0, 151)];
        }).join(","),
        Br = [yr, gr, pr, dr, zr, this[ur(Rn, 0, 0, Zn)], vr, lr][Cr(-Un, 0, 0, Xn)](";"),
        Ar = {};
      Ar[Cr(Yn, 0, 0, 177)] = kr, Ar[Cr(-En, 0, 0, -ge)] = wr, Ar[Cr(qn, 0, 0, dn)] = Dr, Ar._ste = 2, Ar[ur(Tn, 0, 0, Fn)] = Br, this[ur(Vn, 0, 0, Qn)](sr.XkPve + JSON[ur($n, 0, 0, 955)](Ar, null, 2));
      var Ir = {};
      return Ir[ur(975, 0, 0, tr)] = Dr, Ir[Cr(er, 0, 0, nr)] = 2, Ir.h5st = Br, Object.assign({}, t, Ir);
    }
  }, {
    key: _ct2,
    value: function value(t) {
      var e = 474;
      function n(t, n, r, a) {
        return ct(0, 0, t - -e, r);
      }
      switch (String(t)) {
        case "1":
          return function (t) {
            return c(t)[n(686, 0, 693)](i);
          };
        case "2":
          return function (t) {
            return s(t).toString(i);
          };
        case "3":
          return function (t, e) {
            return o(t, e)[n(686, 0, 613)](i);
          };
        default:
          return null;
      }
    }
  }, {
    key: _ref7,
    value: function value(t, e, n) {
      var r = 360,
        a = 348,
        s = 1037,
        o = 1086,
        c = 1146,
        i = 1156,
        u = 1110,
        h = 1118,
        f = 1103,
        l = 399,
        p = 436,
        g = {
          oDWgq: function oDWgq(t, e) {
            return t + e;
          },
          zTbIj: function zTbIj(t, e) {
            return t < e;
          },
          uLPzR: function uLPzR(t, e) {
            return t && e;
          },
          POwsa: function POwsa(t, e) {
            return t === e;
          },
          FGdbW: function FGdbW(t, e, n) {
            return t(e, n);
          }
        };
      var d = "";
      var v = g.oDWgq("+", e);
      function y(t, e, n, r) {
        return st(t - -p, e);
      }
      function b(t, e, n, r) {
        return ct(0, 0, n - -114, r);
      }
      for (var _e9 = 0; g[b(0, 0, 1169, 1194)](_e9, v.length); _e9 += 2) {
        var _p = v[y(r, a)](_e9),
          _m = this._getHash(v[b(0, 0, s, o)](_e9 + 1));
        if (g[b(0, 0, c, i)](_m, _p)) {
          if (g[b(0, 0, u, h)](_p, "+")) {
            d += g[b(0, 0, f, 1046)](_m, t, n);
            continue;
          }
          if (g[y(433, l)](_p, "x")) {
            d = _m(d, n);
            continue;
          }
        }
        break;
      }
      return d;
    }
  }, {
    key: _ref8,
    value: function value(t) {
      var e = 1521,
        n = 1567,
        r = 1479,
        a = 1520,
        s = 1532,
        o = 1538,
        c = 313,
        i = 639,
        f = {
          dElZq: function dElZq(t, e) {
            return t(e);
          },
          xFFeZ: function xFFeZ(t, e) {
            return t(e);
          }
        };
      function l(t, e, n, r) {
        return st(t - i, e);
      }
      function p(t, e, n, r) {
        return ct(0, 0, r - c, t);
      }
      if (f.dElZq(x, t)) {
        var _c2 = t[p(e, 0, 0, n)](16, 28);
        try {
          var _t15 = h[p(1508, 0, 0, r)](f[l(a, 1565)](v, _c2));
          return u.stringify(_t15);
        } catch (t) {
          this[l(s, o)](t);
        }
      }
      return null;
    }
  }]);
}(st(877, 900), st(893, 960), ct(0, 0, 1266, 1344) + st(817, 858), "_requestTo" + st(887, 797) + ct(0, 0, 1264, 1306), ct(0, 0, 1211, 1176), ct(0, 0, 1276, 1373), ct(0, 0, 1209, 1273) + "ey", ct(0, 0, 1183, 1192) + "yAlgorithmExpress");
var ht = {
  debug: !1,
  preRequest: !1
};
ht[ct(0, 0, 1219, 1309)] = 2, ut[ct(0, 0, 1237, 1306)] = ht; 
 			}); 
		define("utils/fm.min-1.1.2.7.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

var _objectSpread2 = require("../@babel/runtime/helpers/objectSpread2");
var _typeof2 = require("../@babel/runtime/helpers/typeof");
var PL = wx;
var exMess = {};
var exWorker = null;
var _fmOpt = {};
var fs = null;
try {
  fs = PL['getFileSystemManager']();
} catch (a) {
  console['log'](a);
}
var baseUrl = _fmOpt['inDev'] ? 'https://pre-we.jd.com' : 'https://we.jd.com';
var keyStr = '23IL<N01c7KvwZO56RSTAfghiFyzWJqVabGH4PQdopUrsCuX*xeBjkltDEmn89.-';
var md5 = function () {
  function b(m, n) {
    var o = (m & 0xffff) + (n & 0xffff);
    var p = (m >> 0x10) + (n >> 0x10) + (o >> 0x10);
    return p << 0x10 | o & 0xffff;
  }
  function c(m, n) {
    return m << n | m >>> 0x20 - n;
  }
  function d(m, n, o, p, r, u) {
    return b(c(b(b(n, m), b(p, u)), r), o);
  }
  function e(m, n, o, p, q, r, u) {
    return d(n & o | ~n & p, m, n, q, r, u);
  }
  function f(m, n, o, p, q, r, u) {
    return d(n & p | o & ~p, m, n, q, r, u);
  }
  function g(m, n, o, p, q, r, u) {
    return d(n ^ o ^ p, m, n, q, r, u);
  }
  function h(m, n, o, p, q, r, u) {
    return d(o ^ (n | ~p), m, n, q, r, u);
  }
  function i(m) {
    var n = 0x67452301;
    var o = -0x10325477;
    var p = -0x67452302;
    var q = 0x10325476;
    for (var r = 0x0; r < m['length']; r += 0x10) {
      var s = n;
      var t = o;
      var u = p;
      var v = q;
      n = e(n, o, p, q, m[r + 0x0], 0x7, -0x28955b88);
      q = e(q, n, o, p, m[r + 0x1], 0xc, -0x173848aa);
      p = e(p, q, n, o, m[r + 0x2], 0x11, 0x242070db);
      o = e(o, p, q, n, m[r + 0x3], 0x16, -0x3e423112);
      n = e(n, o, p, q, m[r + 0x4], 0x7, -0xa83f051);
      q = e(q, n, o, p, m[r + 0x5], 0xc, 0x4787c62a);
      p = e(p, q, n, o, m[r + 0x6], 0x11, -0x57cfb9ed);
      o = e(o, p, q, n, m[r + 0x7], 0x16, -0x2b96aff);
      n = e(n, o, p, q, m[r + 0x8], 0x7, 0x698098d8);
      q = e(q, n, o, p, m[r + 0x9], 0xc, -0x74bb0851);
      p = e(p, q, n, o, m[r + 0xa], 0x11, -0xa44f);
      o = e(o, p, q, n, m[r + 0xb], 0x16, -0x76a32842);
      n = e(n, o, p, q, m[r + 0xc], 0x7, 0x6b901122);
      q = e(q, n, o, p, m[r + 0xd], 0xc, -0x2678e6d);
      p = e(p, q, n, o, m[r + 0xe], 0x11, -0x5986bc72);
      o = e(o, p, q, n, m[r + 0xf], 0x16, 0x49b40821);
      n = f(n, o, p, q, m[r + 0x1], 0x5, -0x9e1da9e);
      q = f(q, n, o, p, m[r + 0x6], 0x9, -0x3fbf4cc0);
      p = f(p, q, n, o, m[r + 0xb], 0xe, 0x265e5a51);
      o = f(o, p, q, n, m[r + 0x0], 0x14, -0x16493856);
      n = f(n, o, p, q, m[r + 0x5], 0x5, -0x29d0efa3);
      q = f(q, n, o, p, m[r + 0xa], 0x9, 0x2441453);
      p = f(p, q, n, o, m[r + 0xf], 0xe, -0x275e197f);
      o = f(o, p, q, n, m[r + 0x4], 0x14, -0x182c0438);
      n = f(n, o, p, q, m[r + 0x9], 0x5, 0x21e1cde6);
      q = f(q, n, o, p, m[r + 0xe], 0x9, -0x3cc8f82a);
      p = f(p, q, n, o, m[r + 0x3], 0xe, -0xb2af279);
      o = f(o, p, q, n, m[r + 0x8], 0x14, 0x455a14ed);
      n = f(n, o, p, q, m[r + 0xd], 0x5, -0x561c16fb);
      q = f(q, n, o, p, m[r + 0x2], 0x9, -0x3105c08);
      p = f(p, q, n, o, m[r + 0x7], 0xe, 0x676f02d9);
      o = f(o, p, q, n, m[r + 0xc], 0x14, -0x72d5b376);
      n = g(n, o, p, q, m[r + 0x5], 0x4, -0x5c6be);
      q = g(q, n, o, p, m[r + 0x8], 0xb, -0x788e097f);
      p = g(p, q, n, o, m[r + 0xb], 0x10, 0x6d9d6122);
      o = g(o, p, q, n, m[r + 0xe], 0x17, -0x21ac7f4);
      n = g(n, o, p, q, m[r + 0x1], 0x4, -0x5b4115bc);
      q = g(q, n, o, p, m[r + 0x4], 0xb, 0x4bdecfa9);
      p = g(p, q, n, o, m[r + 0x7], 0x10, -0x944b4a0);
      o = g(o, p, q, n, m[r + 0xa], 0x17, -0x41404390);
      n = g(n, o, p, q, m[r + 0xd], 0x4, 0x289b7ec6);
      q = g(q, n, o, p, m[r + 0x0], 0xb, -0x155ed806);
      p = g(p, q, n, o, m[r + 0x3], 0x10, -0x2b10cf7b);
      o = g(o, p, q, n, m[r + 0x6], 0x17, 0x4881d05);
      n = g(n, o, p, q, m[r + 0x9], 0x4, -0x262b2fc7);
      q = g(q, n, o, p, m[r + 0xc], 0xb, -0x1924661b);
      p = g(p, q, n, o, m[r + 0xf], 0x10, 0x1fa27cf8);
      o = g(o, p, q, n, m[r + 0x2], 0x17, -0x3b53a99b);
      n = h(n, o, p, q, m[r + 0x0], 0x6, -0xbd6ddbc);
      q = h(q, n, o, p, m[r + 0x7], 0xa, 0x432aff97);
      p = h(p, q, n, o, m[r + 0xe], 0xf, -0x546bdc59);
      o = h(o, p, q, n, m[r + 0x5], 0x15, -0x36c5fc7);
      n = h(n, o, p, q, m[r + 0xc], 0x6, 0x655b59c3);
      q = h(q, n, o, p, m[r + 0x3], 0xa, -0x70f3336e);
      p = h(p, q, n, o, m[r + 0xa], 0xf, -0x100b83);
      o = h(o, p, q, n, m[r + 0x1], 0x15, -0x7a7ba22f);
      n = h(n, o, p, q, m[r + 0x8], 0x6, 0x6fa87e4f);
      q = h(q, n, o, p, m[r + 0xf], 0xa, -0x1d31920);
      p = h(p, q, n, o, m[r + 0x6], 0xf, -0x5cfebcec);
      o = h(o, p, q, n, m[r + 0xd], 0x15, 0x4e0811a1);
      n = h(n, o, p, q, m[r + 0x4], 0x6, -0x8ac817e);
      q = h(q, n, o, p, m[r + 0xb], 0xa, -0x42c50dcb);
      p = h(p, q, n, o, m[r + 0x2], 0xf, 0x2ad7d2bb);
      o = h(o, p, q, n, m[r + 0x9], 0x15, -0x14792c6f);
      n = b(n, s);
      o = b(o, t);
      p = b(p, u);
      q = b(q, v);
    }
    return [n, o, p, q];
  }
  function j(m) {
    var n = '0123456789abcdef';
    var o = '';
    for (var p = 0x0; p < m['length'] * 0x4; p++) {
      o += n['charAt'](m[p >> 0x2] >> p % 0x4 * 0x8 + 0x4 & 0xf) + n['charAt'](m[p >> 0x2] >> p % 0x4 * 0x8 & 0xf);
    }
    return o;
  }
  function k(m) {
    var n = (m['length'] + 0x8 >> 0x6) + 0x1;
    var o = new Array(n * 0x10);
    for (var p = 0x0; p < n * 0x10; p++) o[p] = 0x0;
    for (var q = 0x0; q < m['length']; q++) {
      o[q >> 0x2] |= (m['charCodeAt'](q) & 0xff) << q % 0x4 * 0x8;
    }
    o[i >> 0x2] |= 0x80 << i % 0x4 * 0x8;
    o[n * 0x10 - 0x2] = m['length'] * 0x8;
    return o;
  }
  function l(m) {
    return j(i(k(m)));
  }
  return {
    'hexMD5': l
  };
}();
function _getSystemInfo(b) {
  return new Promise(function (c, d) {
    PL['getSystemInfo']({
      'success': function success(f) {
        _setDeviceInfo({
          'vlv': f['SDKVersion'],
          've': f['version'] || '',
          'fs': f['fontSizeSetting'] || -0x1,
          'la': f['language'] || '',
          'br': f['brand'] || '',
          'mo': f['model'] || '',
          'pr': f['pixelRatio'] || -0x1,
          'pl': f['platform'] || '',
          'sh': f['screenHeight'] || '',
          'sw': f['screenWidth'] || '',
          'sbh': f['statusBarHeight'] || '',
          'sy': f['system'] || '',
          'wh': f['windowHeight'] || '',
          'ww': f['windowWidth'] || '',
          'bl': f['benchmarkLevel'] || ''
        }, b);
        c();
      },
      'fail': function fail(e) {
        d(e);
      },
      'complete': function complete() {}
    });
  });
}
function _getScreenBrightness(b) {
  return new Promise(function (c, d) {
    PL['getScreenBrightness']({
      'success': function success(e) {
        _setDeviceInfo({
          'sbr': e['value']
        }, b);
        c();
      },
      'fail': function fail(e) {
        d(e);
      },
      'complete': function complete() {}
    });
  });
}
function _getNetworkType(b) {
  return new Promise(function (c, d) {
    PL['getNetworkType']({
      'success': function success(f) {
        _setDeviceInfo({
          'nt': f['networkType'] || ''
        }, b);
        c();
      },
      'fail': function fail(e) {
        d(e);
      },
      'complete': function complete() {}
    });
  });
}
function _getUserInfo(b) {
  return new Promise(function (c, d) {
    PL['getUserInfo']({
      'success': function success(f) {
        f['userInfo'] && _setDeviceInfo({
          'au': f['userInfo']['avatarUrl'],
          'ge': f['userInfo']['gender'],
          'nn': f['userInfo']['nickName'],
          'city': f['userInfo']['city'],
          'province': f['userInfo']['province'],
          'country': f['userInfo']['country']
        }, b);
        c();
      },
      'fail': function fail(f) {
        d(f);
      }
    });
  });
}
function _getWifiInfo(b) {
  return new Promise(function (c, d) {
    try {
      PL['getConnectedWifi']({
        'success': function success(f) {
          if (f['wifi']) {
            var g = {};
            g['bs'] = f['wifi']['BSSID'];
            g['ss'] = f['wifi']['SSID'];
            g['aj'] = f['wifi']['autoJoined'];
            g['jj'] = f['wifi']['justJoined'];
            g['sc'] = f['wifi']['secure'];
            g['sgs'] = f['wifi']['signalStrength'];
            _setDeviceInfo({
              'wi': g
            }, b);
          }
          c();
        },
        'fail': function fail(f) {
          d(f);
        }
      });
    } catch (f) {
      d(f);
    }
  });
}
function _getHCEState(b) {
  return new Promise(function (c, d) {
    try {
      PL['getHCEState']({
        'success': function success(f) {
          _setDeviceInfo(f && 0x0 == f['errCode'] ? {
            'hh': 0x0
          } : f['errCode'] ? {
            'hh': f['errCode']
          } : {
            'hh': 0x1
          }, b);
          c();
        },
        'fail': function fail(f) {
          _setDeviceInfo({
            'hh': 0x1
          }, b);
          c();
        }
      });
    } catch (f) {
      _setDeviceInfo({
        'hh': 0x1
      }, b);
      c();
    }
  });
}
function _getAppKeyAndName() {
  return PL['getAccountInfoSync']();
}
var header = {
  'Content-Type': 'text/plain'
};
function getData(b, c, d, e, f) {
  var g = tdencrypt(b['deviceInfo']);
  PL['request']({
    'url': baseUrl + '/stone/1/' + (c == undefined || c == null || c == '' ? 'L64RTJ562VJEYNEQN67XMUWSR4UFLOIQHJYZ3MWERRIKJGP24SDSBDS4I4AMVU24Y3Y7A4UPDICN2' : c),
    'method': 'POST',
    'header': header,
    'data': g,
    'success': function success(h) {
      if (h['data'] && h['data']['code'] == 0x0 && h['data']['data']) {
        _fmOpt['expireTime'] = h['data']['data']['expireTime'] || '600000';
        PL['setStorageSync']('_we_tk', h['data']['data']['tk']);
        PL['setStorageSync']('tk', h['data']['data']['tk']);
        var i = new Date()['getTime']();
        PL['setStorageSync']('oldTime', i);
        var j = h['data']['data']['tk'];
        try {
          if (fs) {
            fs['writeFileSync'](wx['env']['USER_DATA_PATH'] + '/tk.txt', j, 'utf8');
          }
        } catch (k) {
          console['log'](k);
        }
      }
    },
    'fail': function fail() {},
    'complete': function complete(h) {
      reportCallback(e, h);
    }
  });
}
function getTk(b, c, d) {
  var e = PL['getStorageSync']('_we_tk') || PL['getStorageSync']('tk');
  if (!e) {
    try {
      if (fs) {
        fs['readFile']({
          'filePath': wx['env']['USER_DATA_PATH'] + '/tk.txt',
          'encoding': 'utf8',
          'position': 0x0,
          'success': function success(f) {
            var g = /^(jdd|L64R)/;
            var h = g['test'](f['data']) ? f['data'] : '';
            b(h, c, d);
          },
          'fail': function fail(f) {
            b('', c, d);
          }
        });
      } else {
        b('', c, d);
      }
    } catch (f) {
      b('', c, d);
      console['log'](f);
    }
  } else {
    b(e, c, d);
  }
}
function reportData(b, c, d) {
  var e = c['_data']['openid'];
  if (b) {
    getData(c, b, '', d);
  } else {
    if (e || exMess && exMess['codeOff']) {
      getData(c, '', '', d);
    } else {
      PL['login']({
        'force': ![],
        'success': function success(f) {
          getData(c, '', f['code'], d, f['anonymousCode']);
        },
        'fail': function fail() {
          getData(c, '', '', d);
        }
      });
    }
  }
}
function reportCallback(b, c) {
  if (b && typeof b === 'function') {
    var d = PL['getStorageSync']('_we_tk') || PL['getStorageSync']('tk');
    if (c && c['data']) {
      if (c['data']['code'] == 0x0) {
        b({
          'tk': c['data']['data']['tk']
        });
      } else {
        b({
          'errMsg': c['data']['msg'],
          'tk': d
        });
      }
    } else {
      b({
        'errMsg': c['errMsg'],
        'tk': d
      });
    }
  }
}
function tdencrypt(b) {
  var c = JSON['stringify'](b);
  b = encodeURIComponent(c);
  var d = '';
  var e;
  var f;
  var g = '';
  var h;
  var j;
  var k;
  var l = '';
  var m = 0x0;
  do {
    e = b['charCodeAt'](m++);
    f = b['charCodeAt'](m++);
    g = b['charCodeAt'](m++);
    h = e >> 0x2;
    j = (e & 0x3) << 0x4 | f >> 0x4;
    k = (f & 0xf) << 0x2 | g >> 0x6;
    l = g & 0x3f;
    if (isNaN(f)) {
      k = l = 0x40;
    } else if (isNaN(g)) {
      l = 0x40;
    }
    d = d + keyStr['charAt'](h) + keyStr['charAt'](j) + keyStr['charAt'](k) + keyStr['charAt'](l);
    e = f = g = '';
    h = j = k = l = '';
  } while (m < b['length']);
  return d + '/';
}
function compareVersion(b, c) {
  b = b['split']('.');
  c = c['split']('.');
  var d = Math['max'](b['length'], c['length']);
  while (b['length'] < d) {
    b['push']('0');
  }
  while (c['length'] < d) {
    c['push']('0');
  }
  for (var e = 0x0; e < d; e++) {
    var f = parseInt(b[e]);
    var g = parseInt(c[e]);
    if (f > g) {
      return 0x1;
    }
    if (f < g) {
      return -0x1;
    }
  }
  return 0x0;
}
function getCanvasId(b, c) {
  var d = PL['getSystemInfoSync']()['SDKVersion'];
  if (compareVersion(d, '1.9.9') >= 0x0 && !_fmOpt['canvasOff']) {
    _getDeviceUUID(b, b['deviceInfo'], function (e) {
      _setDeviceInfo({
        'ci': e
      }, b);
      c && c();
    });
  } else {
    c && c();
  }
}
function _getDeviceUUID(b, c, d, e, f) {
  var g = {
    'st': new Date()['getTime']()
  };
  var ctx = b['_dom'].ctx;
  var canvasId = b['_data'].canvasId;
  if (!ctx) {
    if (e && e instanceof Function) {
      e({
        'errMsg': 'Canvas\x20creation\x20failed,Please\x20check\x20if\x20canvasId\x20is\x20consistent'
      });
    }
    return;
  }
  var h = c['pl'] || '';
  if (h == 'android') {
    ctx['globalCompositeOperation'] = 'xor';
  } else {
    ctx['globalCompositeOperation'] = 'multiply';
  }
  ctx['rect'](0x0, 0x0, 0xa, 0xa);
  ctx['rect'](0x2, 0x2, 0x6, 0x6);
  ctx['textBaseline'] = 'alphabetic';
  ctx['fillStyle'] = '#ff6600';
  ctx['fillRect'](0x20, 0x1, 0x3e, 0x14);
  ctx['fillStyle'] = '#006699';
  ctx['fillText']('Cwwm\x20aa\x20fjorddbank\x20glbyphs\x20veext\x20qtuiz,\x20😃', 0x2, 0xf);
  ctx['fillStyle'] = 'rgba(102,\x20204,\x200,\x200.2)';
  ctx['font'] = '18pt\x20Arial';
  ctx['fillText']('Cwwm\x20aa\x20fjorddbank\x20glbyphs\x20veext\x20qtuiz,\x20😃', 0x4, 0x2d);
  ctx['fillStyle'] = 'rgb(255,0,255)';
  g['txts'] = new Date()['getTime']();
  var j = 0x10;
  var k = j;
  var l = j;
  ctx['beginPath']();
  ctx['arc'](k, l, j, 0x0, Math['PI'] * 0x2, !![]);
  ctx['closePath']();
  ctx['fill']();
  k = j * 0x2, l = j;
  ctx['fillStyle'] = 'rgb(0,255,255)';
  ctx['beginPath']();
  ctx['arc'](k, l, j, 0x0, Math['PI'] * 0x2, !![]);
  ctx['closePath']();
  ctx['fill']();
  k = j * 1.5, l = j * 0x2;
  ctx['fillStyle'] = 'rgb(255,255,0)';
  ctx['beginPath']();
  ctx['arc'](k, l, j, 0x0, Math['PI'] * 0x2, !![]);
  ctx['closePath']();
  ctx['fill']();
  k = j * 1.5, l = j * 1.5;
  ctx['fillStyle'] = 'rgb(255,0,255)';
  ctx['arc'](k, l, j * 1.5, 0x0, Math['PI'] * 0x2, !![]);
  ctx['arc'](k, l, j / 0x2, 0x0, Math['PI'] * 0x2, !![]);
  ctx['fill']();
  g['circlet'] = new Date()['getTime']();
  var m = 0xf;
  ctx['beginPath']();
  ctx['textBaseline'] = 'top';
  ctx['font'] = '14px\x20Arial';
  ctx['fillStyle'] = '#000000';
  ctx['closePath']();
  var n = '';
  var p = ['cpi', 'br', 'mo', 'pr', 'pl', 'sh', 'sw', 'hh'];
  for (var r = 0x0; r < p['length']; r++) {
    var s = p[r];
    n = c[s] || '';
    ctx['fillText'](n, 0x0, m * (r + 0x1));
  }
  g['fixedt'] = new Date()['getTime']();
  var q = '';
  ctx['draw'](![], function () {
    PL['canvasToTempFilePath']({
      'canvasId': canvasId,
      'x': 0x0,
      'y': 0x0,
      'width': 0x64,
      'height': 0x64,
      'destWidth': 0x64,
      'destHeight': 0x64,
      'fileType': 'png',
      'success': function success(t) {
        try {
          g['drawt'] = new Date()['getTime']();
          var u = PL['getFileSystemManager']()['readFileSync'](t['tempFilePath'], 'base64');
          q = md5['hexMD5'](u);
          g['md5t'] = new Date()['getTime']();
          c['cavt'] = g;
          d && d(q);
        } catch (v) {
          d && d('');
        }
      },
      'fail': function fail() {
        d && d('');
      },
      'complete': function complete(t) {
        f && f(t);
      }
    });
  });
}
function initDeviceInfo(b) {
  var c = _getAppKeyAndName();
  _setDeviceInfo({
    'vid': c['miniProgram']['appId']
  }, b);
  return Promise['all']([_getSystemInfo(b), _getScreenBrightness(b), _getNetworkType(b), _getHCEState(b)]);
}
var tkWorker = function tkWorker(b, c, d, e) {
  var f = typeof b === 'string' ? b : '';
  var g = typeof c === 'string' ? c : '';
  this['_data'] = {
    'canvasId': d,
    'openid': f,
    'unionId': g
  };
  this['_dom'] = {
    'ctx': e
  };
};
function _setDeviceInfo(b, c) {
  _typeof2(b) === 'object' && (c['deviceInfo'] = _objectSpread2(_objectSpread2({}, c['deviceInfo']), b));
}
tkWorker['prototype'] = {
  'init': function init() {
    var b = new Date()['getTime']();
    this['deviceInfo'] = {};
    _setDeviceInfo({
      'sv': '1.1.2.6',
      'clist': b,
      'bk': _fmOpt['bizKey'],
      'unionId': this['_data']['unionId'],
      'cliet': b,
      'oid': this['_data']['openid'],
      'mpt': 0x1
    }, this);
  },
  'getToken': function getToken(b) {
    var c = this;
    initDeviceInfo(c)['then'](function (d) {
      _setDeviceInfo({
        'cliet': new Date()['getTime']()
      }, c);
      if (!_fmOpt['canvasOff']) {
        getCanvasId(c, function () {
          getTk(reportData, c, b);
        });
      } else {
        getTk(reportData, c, b);
      }
    });
  }
};
module['exports'] = {
  'config': function config(b, c) {
    exMess['canvasId'] = 'fbfd3ec3c4ab4213b9a09b5c5e769ceb';
    _fmOpt['canvasOff'] = c['canvasOff'];
    _fmOpt['bizKey'] = c['bizKey'];
    _fmOpt['inDev'] = c['inDev'];
    if (!c['canvasOff']) {
      exMess['ctx'] = PL['createCanvasContext'](exMess['canvasId'], b);
    }
  },
  'init': function init(b) {
    exMess['openid'] = b['openid'];
    exMess['unionId'] = b['unionId'];
    exMess['codeOff'] = b['codeOff'];
    exWorker = new tkWorker(exMess['openid'], exMess['unionId'], exMess['canvasId'], exMess['ctx']);
    exWorker['init']();
  },
  'getEid': function getEid(b) {
    var c = PL['getStorageSync']('_we_tk') || PL['getStorageSync']('tk');
    var d = new Date()['getTime']();
    var e = PL['getStorageSync']('oldTime');
    if (c) {
      b({
        'tk': c
      });
      if (e && d - e > _fmOpt['expireTime']) {
        exWorker['getToken']('');
      }
      return c;
    }
    return exWorker && exWorker['getToken'](b);
  },
  'tkWorker': tkWorker
}; 
 			}); 
		define("utils/report.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.exposure = exposure;
exports.logClick = logClick;
exports.pv = pv;
exports.setlog = setlog;
var logUtil = require('./weixinAppReport.js');
var log = logUtil.init();

/**
 *setlog埋点
 *
 * @param {*} options
 * @param {*} pageId
 */
function setlog(pageId, options, url, pparam) {
  var pin = wx.getStorageSync('pin');
  var siteId = wx.getStorageSync('siteId');
  var jda = wx.getStorageSync('__jda');
  var uuid = jda && jda.split('.').length > 2 ? jda.split('.')[1] : '';
  wx.getSystemInfo({
    success: function success(res) {},
    fail: function fail(res) {},
    complete: function complete(res) {
      //JA2019_5112348是京购小程序站点ID
      if (res.host && res.host.appId) {
        log.set({
          url: url,
          //当前页面地址，小程序插件环境需要传入，普通环境采集代码会自动获取
          urlParam: options,
          //onLoad事件传入的url参数对象
          siteId: siteId ? siteId : 'JA2019_5112348',
          //这里默认使用京购小程序的站点ID，EasyAnalytics申请的站点编号，必填；
          appid: res.host.appId,
          //微信提供的appid，必填
          account: pin ? pin : '-',
          //传入用户登陆京东的账号
          pparam: pparam,
          //五级事件中page-param参数，选填，默认取当前页面访问参数
          pageId: pageId,
          //五级事件中page-id参数，选填，默认为空
          uuid: uuid
        });
      } else {
        log.set({
          url: url,
          //当前页面地址，小程序插件环境需要传入，普通环境采集代码会自动获取
          urlParam: options,
          //onLoad事件传入的url参数对象
          siteId: 'JA2019_5112348',
          //默认使用京购小程序的站点ID，EasyAnalytics申请的站点编号，必填；开普勒小程序固定用：WXAPP-JA2016-1
          appid: 'wxa5bf5ee667d91626',
          //微信提供的appid，必填,此处默认使用插件的
          account: pin ? pin : '-',
          //传入用户登陆京东的账号
          pparam: pparam,
          //五级事件中page-param参数，选填，默认取当前页面访问参数
          pageId: pageId,
          //五级事件中page-id参数，选填，默认为空
          uuid: uuid
        });
      }
    }
  });
}

/**
 *pv埋点
 *
 */
function pv(pparam) {
  log.pv({
    pparam: pparam
  });
}

/**
 * 曝光
 * @param eid-必填-日志标识
 * @param elevel-不必填-点击位置event level
 * @param eparam-不必填-点击位置event param
 * @param pname-不必填-事件发生时的page name
 * @param pparam-不必填-事件发生时的page param
 */
function exposure(eid, elevel, eparam, pname, pparam) {
  var ext = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : {};
  log.exposure({
    "eid": eid,
    "elevel": elevel,
    "eparam": eparam,
    "pname": pname,
    "pparam": pparam,
    "ext": ext
  });
}

/**
 *eventClick 点击埋点
 *
 * @param {*} e
 * @param {*} eid
 * @param {*} skuid
 * @param {*} url
 */
/**
 * [点击埋点]
 * @param {string} eid [event_id:事件id]
 * @param {string} eparam [event_param:点击类型]
 * @param {string} pparam [page_param:页面参数]
 * @param {string} elevel [first_tab/second_tab:页面参数]
 */
function logClick(eid, eparam, pparam, elevel, target, event) {
  log.click({
    eid: eid,
    elevel: elevel,
    eparam: eparam,
    pparam: pparam,
    target: target,
    //选填，点击事件目标链接，凡是能取到链接的都要上报
    event: event //建议填写，点击事件event对象
  });
} 
 			}); 
		define("utils/request.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Req = Req;
var _regeneratorRuntime2 = require("../@babel/runtime/helpers/regeneratorRuntime");
var _objectSpread2 = require("../@babel/runtime/helpers/objectSpread2");
var _asyncToGenerator2 = require("../@babel/runtime/helpers/asyncToGenerator");
var _fmMin = _interopRequireDefault(require("./fm.min-1.1.2.7"));
var _sign = _interopRequireDefault(require("./sign"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
//指纹sdk

_fmMin.default.config(null, {
  bizKey: 'bce044c839bb9eb811aad5af18a629e199da4e13',
  //bizKey申请方式见本页下方：八、bizKey申请
  canvasOff: true
});
_fmMin.default.init({
  openid: '',
  codeOff: true
});
var tk = '';
function Req(_x) {
  return _Req.apply(this, arguments);
}
function _Req() {
  _Req = _asyncToGenerator2( /*#__PURE__*/_regeneratorRuntime2().mark(function _callee(functionId) {
    var body,
      method,
      signId,
      selfUrl,
      jda,
      uuid,
      isDev,
      loginPlugin,
      accountInfo,
      envVersion,
      apiUrl,
      time,
      url,
      header,
      pt_pin,
      pt_key,
      wq_uin,
      wq_skey,
      loginP,
      _cookie,
      params,
      finalParams,
      utilSign,
      data,
      _args = arguments;
    return _regeneratorRuntime2().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          body = _args.length > 1 && _args[1] !== undefined ? _args[1] : {};
          method = _args.length > 2 && _args[2] !== undefined ? _args[2] : 'GET';
          signId = _args.length > 3 && _args[3] !== undefined ? _args[3] : '';
          selfUrl = _args.length > 4 ? _args[4] : undefined;
          if (tk) {
            _context.next = 8;
            break;
          }
          _context.next = 7;
          return _fmMin.default.getEid(function (res) {});
        case 7:
          tk = _context.sent;
        case 8:
          jda = wx.getStorageSync('__jda');
          uuid = jda && jda.split('.').length > 2 ? jda.split('.')[1] : ''; //预发还是线上。true为预发
          isDev = wx.getStorageSync('dev'); //是否接入统一登录插件
          loginPlugin = wx.getStorageSync('loginPlugin');
          accountInfo = wx.getAccountInfoSync(); //环境，正式版本强制切线上接口
          envVersion = accountInfo.miniProgram.envVersion; //预发并且不是线上版本小程序，使用预发接口
          apiUrl = isDev && envVersion !== 'release' ? 'https://beta-api.m.jd.com' : 'https://api.m.jd.com';
          time = new Date().getTime();
          url = selfUrl ? selfUrl : apiUrl;
          header = {
            'content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
            cookie: ''
          }; //获取color需要的cookie。该值是使用方在页面加载时传入的。
          pt_pin = wx.getStorageSync('pin');
          pt_key = wx.getStorageSync('pt_key');
          wq_uin = wx.getStorageSync('wq_uin');
          wq_skey = wx.getStorageSync('wq_skey'); //如果接入方小程序有接入京东统一小程序登录插件，自己调用插件方法获取登录态
          if (loginPlugin && !(pt_pin && pt_key)) {
            //使用登录插件获取
            loginP = requirePlugin('loginPlugin');
            pt_pin = loginP.getPtPin();
            pt_key = loginP.getPtKey();
          }
          _cookie = "pt_pin=".concat(encodeURIComponent(pt_pin), ";pt_key=").concat(pt_key, ";wq_skey=").concat(wq_skey, ";wq_uin=").concat(wq_uin, ";__jda=").concat(jda);
          header.cookie = _cookie;

          // 接口入参
          params = {
            functionId: functionId,
            'x-api-eid-token': tk,
            //反爬场景所需指纹
            body: JSON.stringify(_objectSpread2({}, body)),
            loginType: wq_skey && wq_uin ? 11 : undefined,
            //常购清单楼层使用11
            appid: 'offline_jd_weapp',
            _t: time,
            uuid: uuid
          };
          finalParams = params; // 加签
          if (!signId) {
            _context.next = 41;
            break;
          }
          _context.prev = 28;
          _context.next = 31;
          return (0, _sign.default)(signId);
        case 31:
          utilSign = _context.sent;
          _context.next = 34;
          return utilSign(params);
        case 34:
          data = _context.sent;
          // 返回结果 data 中包含了 Color 接口的业务入参 和 h5st
          finalParams = Object.assign(params, {
            h5st: data["h5st"]
          });
          _context.next = 41;
          break;
        case 38:
          _context.prev = 38;
          _context.t0 = _context["catch"](28);
          console.log('ubb req sign err---', _context.t0);
        case 41:
          return _context.abrupt("return", new Promise(function (resolve, reject) {
            /* eslint-disable no-restricted-properties */
            wx.request({
              url: url,
              method: method,
              header: header,
              timeout: 5000,
              data: finalParams,
              success: function success(res) {
                // 只返回body，header和statusCode不要了
                resolve(_objectSpread2(_objectSpread2({}, res.data), {}, {
                  backParams: body
                }));
              },
              fail: function fail(err) {
                reject(err);
              }
            });
          }));
        case 42:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[28, 38]]);
  }));
  return _Req.apply(this, arguments);
} 
 			}); 
		define("utils/sign.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = getSignedParams;
var _regeneratorRuntime2 = require("../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../@babel/runtime/helpers/asyncToGenerator");
var _jsSecurityJdxcx = _interopRequireDefault(require("@legos/js-security-jdxcx"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
/* eslint-disable */

var CryptoJS = CryptoJS || function (h, s) {
  var f = {},
    t = f.lib = {},
    g = function g() {},
    j = t.Base = {
      extend: function extend(a) {
        g.prototype = this;
        var c = new g();
        a && c.mixIn(a);
        c.hasOwnProperty("init") || (c.init = function () {
          c.$super.init.apply(this, arguments);
        });
        c.init.prototype = c;
        c.$super = this;
        return c;
      },
      create: function create() {
        var a = this.extend();
        a.init.apply(a, arguments);
        return a;
      },
      init: function init() {},
      mixIn: function mixIn(a) {
        for (var c in a) a.hasOwnProperty(c) && (this[c] = a[c]);
        a.hasOwnProperty("toString") && (this.toString = a.toString);
      },
      clone: function clone() {
        return this.init.prototype.extend(this);
      }
    },
    q = t.WordArray = j.extend({
      init: function init(a, c) {
        a = this.words = a || [];
        this.sigBytes = c != s ? c : 4 * a.length;
      },
      toString: function toString(a) {
        return (a || u).stringify(this);
      },
      concat: function concat(a) {
        var c = this.words,
          d = a.words,
          b = this.sigBytes;
        a = a.sigBytes;
        this.clamp();
        if (b % 4) for (var e = 0; e < a; e++) c[b + e >>> 2] |= (d[e >>> 2] >>> 24 - 8 * (e % 4) & 255) << 24 - 8 * ((b + e) % 4);else if (65535 < d.length) for (e = 0; e < a; e += 4) c[b + e >>> 2] = d[e >>> 2];else c.push.apply(c, d);
        this.sigBytes += a;
        return this;
      },
      clamp: function clamp() {
        var a = this.words,
          c = this.sigBytes;
        a[c >>> 2] &= 4294967295 << 32 - 8 * (c % 4);
        a.length = h.ceil(c / 4);
      },
      clone: function clone() {
        var a = j.clone.call(this);
        a.words = this.words.slice(0);
        return a;
      },
      random: function random(a) {
        for (var c = [], d = 0; d < a; d += 4) c.push(4294967296 * h.random() | 0);
        return new q.init(c, a);
      }
    }),
    v = f.enc = {},
    u = v.Hex = {
      stringify: function stringify(a) {
        var c = a.words;
        a = a.sigBytes;
        for (var d = [], b = 0; b < a; b++) {
          var e = c[b >>> 2] >>> 24 - 8 * (b % 4) & 255;
          d.push((e >>> 4).toString(16));
          d.push((e & 15).toString(16));
        }
        return d.join("");
      },
      parse: function parse(a) {
        for (var c = a.length, d = [], b = 0; b < c; b += 2) d[b >>> 3] |= parseInt(a.substr(b, 2), 16) << 24 - 4 * (b % 8);
        return new q.init(d, c / 2);
      }
    },
    k = v.Latin1 = {
      stringify: function stringify(a) {
        var c = a.words;
        a = a.sigBytes;
        for (var d = [], b = 0; b < a; b++) d.push(String.fromCharCode(c[b >>> 2] >>> 24 - 8 * (b % 4) & 255));
        return d.join("");
      },
      parse: function parse(a) {
        for (var c = a.length, d = [], b = 0; b < c; b++) d[b >>> 2] |= (a.charCodeAt(b) & 255) << 24 - 8 * (b % 4);
        return new q.init(d, c);
      }
    },
    l = v.Utf8 = {
      stringify: function stringify(a) {
        try {
          return decodeURIComponent(escape(k.stringify(a)));
        } catch (c) {
          throw Error("Malformed UTF-8 data");
        }
      },
      parse: function parse(a) {
        return k.parse(unescape(encodeURIComponent(a)));
      }
    },
    x = t.BufferedBlockAlgorithm = j.extend({
      reset: function reset() {
        this._data = new q.init();
        this._nDataBytes = 0;
      },
      _append: function _append(a) {
        "string" == typeof a && (a = l.parse(a));
        this._data.concat(a);
        this._nDataBytes += a.sigBytes;
      },
      _process: function _process(a) {
        var c = this._data,
          d = c.words,
          b = c.sigBytes,
          e = this.blockSize,
          f = b / (4 * e),
          f = a ? h.ceil(f) : h.max((f | 0) - this._minBufferSize, 0);
        a = f * e;
        b = h.min(4 * a, b);
        if (a) {
          for (var m = 0; m < a; m += e) this._doProcessBlock(d, m);
          m = d.splice(0, a);
          c.sigBytes -= b;
        }
        return new q.init(m, b);
      },
      clone: function clone() {
        var a = j.clone.call(this);
        a._data = this._data.clone();
        return a;
      },
      _minBufferSize: 0
    });
  t.Hasher = x.extend({
    cfg: j.extend(),
    init: function init(a) {
      this.cfg = this.cfg.extend(a);
      this.reset();
    },
    reset: function reset() {
      x.reset.call(this);
      this._doReset();
    },
    update: function update(a) {
      this._append(a);
      this._process();
      return this;
    },
    finalize: function finalize(a) {
      a && this._append(a);
      return this._doFinalize();
    },
    blockSize: 16,
    _createHelper: function _createHelper(a) {
      return function (c, d) {
        return new a.init(d).finalize(c);
      };
    },
    _createHmacHelper: function _createHmacHelper(a) {
      return function (c, d) {
        return new w.HMAC.init(a, d).finalize(c);
      };
    }
  });
  var w = f.algo = {};
  return f;
}(Math);
(function (h) {
  for (var s = CryptoJS, f = s.lib, t = f.WordArray, g = f.Hasher, f = s.algo, j = [], q = [], v = function v(a) {
      return 4294967296 * (a - (a | 0)) | 0;
    }, u = 2, k = 0; 64 > k;) {
    var l;
    a: {
      l = u;
      for (var x = h.sqrt(l), w = 2; w <= x; w++) if (!(l % w)) {
        l = !1;
        break a;
      }
      l = !0;
    }
    l && (8 > k && (j[k] = v(h.pow(u, 0.5))), q[k] = v(h.pow(u, 1 / 3)), k++);
    u++;
  }
  var a = [],
    f = f.SHA256 = g.extend({
      _doReset: function _doReset() {
        this._hash = new t.init(j.slice(0));
      },
      _doProcessBlock: function _doProcessBlock(c, d) {
        for (var b = this._hash.words, e = b[0], f = b[1], m = b[2], h = b[3], p = b[4], j = b[5], k = b[6], l = b[7], n = 0; 64 > n; n++) {
          if (16 > n) a[n] = c[d + n] | 0;else {
            var r = a[n - 15],
              g = a[n - 2];
            a[n] = ((r << 25 | r >>> 7) ^ (r << 14 | r >>> 18) ^ r >>> 3) + a[n - 7] + ((g << 15 | g >>> 17) ^ (g << 13 | g >>> 19) ^ g >>> 10) + a[n - 16];
          }
          r = l + ((p << 26 | p >>> 6) ^ (p << 21 | p >>> 11) ^ (p << 7 | p >>> 25)) + (p & j ^ ~p & k) + q[n] + a[n];
          g = ((e << 30 | e >>> 2) ^ (e << 19 | e >>> 13) ^ (e << 10 | e >>> 22)) + (e & f ^ e & m ^ f & m);
          l = k;
          k = j;
          j = p;
          p = h + r | 0;
          h = m;
          m = f;
          f = e;
          e = r + g | 0;
        }
        b[0] = b[0] + e | 0;
        b[1] = b[1] + f | 0;
        b[2] = b[2] + m | 0;
        b[3] = b[3] + h | 0;
        b[4] = b[4] + p | 0;
        b[5] = b[5] + j | 0;
        b[6] = b[6] + k | 0;
        b[7] = b[7] + l | 0;
      },
      _doFinalize: function _doFinalize() {
        var a = this._data,
          d = a.words,
          b = 8 * this._nDataBytes,
          e = 8 * a.sigBytes;
        d[e >>> 5] |= 128 << 24 - e % 32;
        d[(e + 64 >>> 9 << 4) + 14] = h.floor(b / 4294967296);
        d[(e + 64 >>> 9 << 4) + 15] = b;
        a.sigBytes = 4 * d.length;
        this._process();
        return this._hash;
      },
      clone: function clone() {
        var a = g.clone.call(this);
        a._hash = this._hash.clone();
        return a;
      }
    });
  s.SHA256 = g._createHelper(f);
  s.HmacSHA256 = g._createHmacHelper(f);
})(Math);
function getSignedParams(_x) {
  return _getSignedParams.apply(this, arguments);
}
function _getSignedParams() {
  _getSignedParams = _asyncToGenerator2( /*#__PURE__*/_regeneratorRuntime2().mark(function _callee(appId) {
    var paramsSignInst;
    return _regeneratorRuntime2().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          paramsSignInst = new _jsSecurityJdxcx.default({
            appId: appId,
            debug: false
          });
          return _context.abrupt("return", function (bParams) {
            var staticResult = {
              h5st: null,
              originParam: bParams,
              signedParams: {}
            };
            var requiredParamList = ['functionId', 'appid', 'client', 'body', 'clientVersion', 'sign', 't', 'jsonp'];
            var paramsSign = requiredParamList.reduce(function (acc, curr) {
              var value = bParams[curr];
              if (value) {
                if (curr === 'body') {
                  value = CryptoJS.SHA256(value).toString();
                }
                acc[curr] = value;
              }
              return acc;
            }, {});
            return paramsSignInst.sign(paramsSign).then(function (signedParams) {
              return {
                h5st: signedParams.h5st ? encodeURI(signedParams.h5st) : null,
                originParam: bParams,
                signedParams: signedParams
              };
            }).catch(function () {
              return staticResult;
            });
          });
        case 5:
          _context.prev = 5;
          _context.t0 = _context["catch"](0);
          return _context.abrupt("return", function (bParams) {
            return Promise.resolve({
              h5st: null,
              originParam: bParams,
              signedParams: {}
            });
          });
        case 8:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[0, 5]]);
  }));
  return _getSignedParams.apply(this, arguments);
} 
 			}); 
		define("utils/utils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.throttle = void 0;
// 节流
var throttle = exports.throttle = function throttle(fn, wait) {
  var timer;
  var context, args;
  var run = function run() {
    timer = setTimeout(function () {
      fn.apply(context, args);
      clearTimeout(timer);
      timer = null;
    }, wait);
  };
  return function () {
    context = this;
    args = arguments;
    if (!timer) {
      console.log("throttle, set");
      run();
    } else {
      console.log("throttle, ignore");
    }
  };
}; 
 			}); 
		define("utils/weixinAppReport.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

/* 2021-03-05 16:05:39 @issue to lijiwen@jd.com Thanks */
!function () {
  function v(e) {
    if (x && m.own[e]) return x.getStorage(e);
    var t = "";
    try {
      t = wx.getStorageSync(e);
    } catch (e) {}
    return t;
  }
  function l(e, t) {
    if (x && m.own[e]) return x.setStorage(e, t);
    try {
      wx.setStorageSync(e, t);
    } catch (e) {}
  }
  var x,
    c,
    h = {
      1e3: ["direct", "t_1000578828_xcx_1000_wxtd", "xcx", ""],
      1001: ["direct", "t_1000578828_xcx_1001_fxrk", "xcx", ""],
      1005: ["weixin", "t_1000578826_xcx_1005_fxss", "xcx", ""],
      1006: ["weixin", "t_1000578826_xcx_1006_fxss", "xcx", ""],
      1007: ["weixin", "t_1000578832_xcx_1007_drxxkp", "xcx", ""],
      1008: ["weixin", "t_1000578832_xcx_1008_qlxxkp", "xcx", ""],
      1010: ["direct", "t_1000578828_xcx_1010_scj", "xcx", ""],
      1011: ["weixin", "t_1000578833_xcx_1011_smewm", "xcx", ""],
      1012: ["weixin", "t_1000578833_xcx_1011_smewm", "xcx", ""],
      1013: ["weixin", "t_1000578833_xcx_1011_smewm", "xcx", ""],
      1014: ["weixin", "t_1000578827_xcx_1014_xcxmbxx", "xcx", ""],
      1017: ["weixin", "t_1000578829_xcx_1017_tyb", "xcx", ""],
      1019: ["direct", "t_1000578830_xcx_1019_qb", "xcx", ""],
      1020: ["weixin", "t_1000072662_xcx_1020_gzhjs", "xcx", ""],
      1022: ["direct", "t_1000578828_xcx_1022_zdrk", "xcx", ""],
      1023: ["direct", "t_1000578828_xcx_1023_zmtb", "xcx", ""],
      1024: ["direct", "t_1000578828_xcx_1024_xcxjs", "xcx", ""],
      1025: ["weixin", "t_1000578833_xcx_1025_smywm", "xcx", ""],
      1026: ["weixin", "t_1000578829_xcx_1026_fjxcx", "xcx", ""],
      1027: ["weixin", "t_1000578826_xcx_1027_dbss", "xcx", ""],
      1028: ["direct", "t_1000578836_xcx_1028_kqkb", "xcx", ""],
      1029: ["direct", "t_1000578836_xcx_1029_kqxq", "xcx", ""],
      1030: ["weixin", "t_1000578829_xcx_1030_zdhcs", "xcx", ""],
      1031: ["weixin", "t_1000578833_xcx_1025_smywm", "xcx", ""],
      1032: ["weixin", "t_1000578833_xcx_1025_smywm", "xcx", ""],
      1034: ["weixin", "t_1000578827_xcx_1034_zfwcxx", "xcx", ""],
      1035: ["weixin", "t_1000072662_xcx_1035_cdl", "xcx", ""],
      1036: ["weixin", "t_335139774_xcx_1036_appfxxx", "xcx", ""],
      1037: ["weixin", "t_1000578834_xcx_1037_xcxtz", "xcx", ""],
      1038: ["weixin", "t_1000578834_xcx_1038_xcxtz", "xcx", ""],
      1039: ["weixin", "t_1000578829_xcx_1039_yds", "xcx", ""],
      1042: ["weixin", "t_1000578826_xcx_1042_tjss", "xcx", ""],
      1043: ["weixin", "t_1000072662_xcx_1043_gzhxx", "xcx", ""],
      1044: ["weixin", "t_1000578832_xcx_1044_fxxxkp", "xcx", ""],
      1045: ["weixin", "t_1000578835_xcx_1045_pyq", "xcx", ""],
      1046: ["weixin", "t_1000578835_xcx_1046_xqy", "xcx", ""],
      1047: ["weixin", "t_1000578833_xcx_1047_smxcxm", "xcx", ""],
      1048: ["weixin", "t_1000578833_xcx_1047_smxcxm", "xcx", ""],
      1049: ["weixin", "t_1000578833_xcx_1047_smxcxm", "xcx", ""],
      1052: ["direct", "t_1000578836_xcx_1052_kqmdlb", "xcx", ""],
      1053: ["weixin", "t_1000578826_xcx_1053_sys", "xcx", ""],
      1054: ["direct", "t_1000578828_xcx_1054_dbss", "xcx", ""],
      1055: ["weixin", "t_1000578829_xcx_1055_h5hq", "xcx", ""],
      1056: ["weixin", "t_1000578829_xcx_1056_ylbf", "xcx", ""],
      1057: ["direct", "t_1000578830_xcx_1057_yxkxqy", "xcx", ""],
      1058: ["weixin", "t_1000072663_xcx_1058_gzhwz", "xcx", ""],
      1059: ["weixin", "t_1000578829_xcx_1059_yqy", "xcx", ""],
      1064: ["weixin", "t_1000578829_xcx_1064_wifilj", "xcx", ""],
      1067: ["weixin", "t_1000578835_xcx_1067_gzh", "xcx", ""],
      1068: ["weixin", "t_1000578835_xcx_1068_fjxcx", "xcx", ""],
      1069: ["weixin", "t_1000578829_xcx_1069_ydyy", "xcx", ""],
      1071: ["direct", "t_1000578830_xcx_1071_yxklby", "xcx", ""],
      1072: ["weixin", "t_1000578833_xcx_1072_ewmsk", "xcx", ""],
      1073: ["weixin", "t_1000578829_xcx_1073_kfxx", "xcx", ""],
      1074: ["weixin", "t_1000072663_xcx_1074_gzhxx", "xcx", ""],
      1077: ["weixin", "t_1000578829_xcx_1077_yzb", "xcx", ""],
      1078: ["weixin", "t_1000578829_xcx_1078_wifilj", "xcx", ""],
      1079: ["weixin", "t_1000578829_xcx_1079_yxzx", "xcx", ""],
      1081: ["weixin", "t_1000578829_xcx_1081_kfwzl", "xcx", ""],
      1082: ["weixin", "t_1000072663_xcx_1082_hhwzl", "xcx", ""],
      1084: ["weixin", "t_1000578835_xcx_1084_ysy", "xcx", ""],
      1088: ["direct", "t_1000578828_xcx_1088_hhxx", "xcx", ""],
      1089: ["direct", "t_1000578828_xcx_1089_ltkxl", "xcx", ""],
      1090: ["direct", "t_1000578828_xcx_1090_xcxcd", "xcx", ""],
      1091: ["weixin", "t_1000072663_xcx_1091_wzspkp", "xcx", ""],
      1092: ["direct", "t_1000578829_xcx_1092_csfwrk", "xcx", ""],
      1095: ["weixin", "t_1000578835_xcx_1095_xcxzj", "xcx", ""],
      1096: ["direct", "t_1000578828_xcx_1096_ltjl", "xcx", ""],
      1097: ["weixin", "t_1000578829_xcx_1097_zfqy", "xcx", ""],
      1099: ["direct", "t_1000578829_xcx_1099_cj", "xcx", ""],
      1100: ["direct", "t_1000578828_xcx_1100_hbfmxqy", "xcx", ""],
      1102: ["weixin", "t_1000072663_xcx_1102_fwyl", "xcx", ""],
      1103: ["direct", "t_1000578829_xcx_1103_fxwd", "xcx", ""],
      1104: ["direct", "t_1000578829_xcx_1104_xlwd", "xcx", ""],
      1106: ["direct", "t_1000578828_xcx_1106_xlss", "xcx", ""],
      1107: ["direct", "t_1000578828_xcx_1107_dyxx", "xcx", ""],
      1112: ["direct", "t_1000072660_17008_79", "xcx", ""],
      1113: ["direct", "t_1000578828_xcx_1113_azfyp", "xcx", ""],
      1114: ["direct", "t_1000578828_xcx_1114_azcbl", "xcx", ""],
      1119: ["direct", "t_1000578828_xcx_1119_qywxgzt", "xcx", ""],
      1120: ["direct", "t_1000578828_xcx_1120_qywxgrzl", "xcx", ""],
      1121: ["weixin", "t_1000578832_xcx_1121_qywxltjhk", "xcx", ""],
      1124: ["weixin", "t_1000578833_xcx_1124_smywym", "xcx", ""],
      1125: ["weixin", "t_1000578833_xcx_1124_smywym", "xcx", ""],
      1126: ["weixin", "t_1000578833_xcx_1124_smywym", "xcx", ""],
      1129: ["weixin", "t_1000578829_xcx_1129_pc", "xcx", ""],
      1131: ["direct", "t_1000578828_xcx_1131_fcdk", "xcx", ""],
      1133: ["direct", "t_1000578828_xcx_1133_yjsb", "xcx", ""],
      1135: ["weixin", "t_1000578829_xcx_1135_zcxtz", "xcx", ""],
      1150: ["weixin", "t_1000578833_xcx_1150_sspm", "xcx", ""],
      1152: ["weixin", "t_1000072663_xcx_1152_dyhspdkxcx", "xcx", ""],
      1153: ["weixin", "t_1000578833_xcx_1253_swjgy", "xcx", ""],
      1154: ["weixin", "t_1000578832_xcx_1154_pyqdy", "xcx", ""],
      1155: ["weixin", "t_1000578832_xcx_1155_pyqdytz", "xcx", ""],
      1157: ["weixin", "t_1000578832_xcx_1157_fqhhhk", "xcx", ""],
      1158: ["weixin", "t_1000578832_xcx_1158_qgjdkxcx", "xcx", ""],
      1167: ["direct", "t_1000578828_xcx_1167_bqtz", "xcx", ""],
      1168: ["weixin", "t_1000578828_xcx_1168_qqllq", "xcx", ""]
    },
    n = wx.request,
    e = wx.getSystemInfo,
    t = wx.getNetworkType,
    m = {
      jdaKey: "__jda",
      jddKey: "__jdd",
      jdvKey: "__jdv",
      customerInfoKey: "union_customerinfo",
      jdvTimeMS: 864e5,
      customerInfoTime: 86400,
      sessionTime: 1800,
      referKey: "__refer",
      md5Salt: "5YT%aC89$22OI@pQ",
      own: {
        __jda: 1,
        __jdd: 1,
        __jdv: 1,
        __refer: 1,
        appid: 1,
        jdwcx: 1,
        jdzdm: 1,
        union_customerinfo: 1
      },
      addr: function addr() {
        var e = "https://neptune.jd.com/log/m";
        try {
          var t = getApp({
            allowDefault: !0
          });
          t && t.globalRequestUrl && (e = t.globalRequestUrl.replace(/\/*$/, "/neptune/log/m"));
        } catch (e) {}
        return e;
      }
    },
    i = 0;
  function r(e) {
    e = e || "tr-" + i++, this.name = e, this.logCache = [], this.env = [], this.ext = {}, this.isReady = r.isWxDataReady, r.loggerList && r.loggerList instanceof Array && r.loggerList.push(this), r.isInitJda || (r.initJda(), r.isInitJda = !0);
  }
  function _(e) {
    return s(a(o(e)));
  }
  function a(e) {
    return p(u(d(e), 8 * e.length));
  }
  function s(e) {
    for (var t, x = c ? "0123456789ABCDEF" : "0123456789abcdef", i = "", n = 0; n < e.length; n++) t = e.charCodeAt(n), i += x.charAt(t >>> 4 & 15) + x.charAt(15 & t);
    return i;
  }
  function o(e) {
    for (var t, x, i = "", n = -1; ++n < e.length;) t = e.charCodeAt(n), x = n + 1 < e.length ? e.charCodeAt(n + 1) : 0, 55296 <= t && t <= 56319 && 56320 <= x && x <= 57343 && (t = 65536 + ((1023 & t) << 10) + (1023 & x), n++), t <= 127 ? i += String.fromCharCode(t) : t <= 2047 ? i += String.fromCharCode(192 | t >>> 6 & 31, 128 | 63 & t) : t <= 65535 ? i += String.fromCharCode(224 | t >>> 12 & 15, 128 | t >>> 6 & 63, 128 | 63 & t) : t <= 2097151 && (i += String.fromCharCode(240 | t >>> 18 & 7, 128 | t >>> 12 & 63, 128 | t >>> 6 & 63, 128 | 63 & t));
    return i;
  }
  function d(e) {
    var t,
      x = Array(e.length >> 2);
    for (t = 0; t < x.length; t++) x[t] = 0;
    for (t = 0; t < 8 * e.length; t += 8) x[t >> 5] |= (255 & e.charCodeAt(t / 8)) << t % 32;
    return x;
  }
  function p(e) {
    for (var t = "", x = 0; x < 32 * e.length; x += 8) t += String.fromCharCode(e[x >> 5] >>> x % 32 & 255);
    return t;
  }
  function u(e, t) {
    e[t >> 5] |= 128 << t % 32, e[14 + (t + 64 >>> 9 << 4)] = t;
    for (var x = 1732584193, i = -271733879, n = -1732584194, c = 271733878, r = 0; r < e.length; r += 16) {
      var _ = x,
        a = i,
        s = n,
        o = c;
      x = g(x, i, n, c, e[r + 0], 7, -680876936), c = g(c, x, i, n, e[r + 1], 12, -389564586), n = g(n, c, x, i, e[r + 2], 17, 606105819), i = g(i, n, c, x, e[r + 3], 22, -1044525330), x = g(x, i, n, c, e[r + 4], 7, -176418897), c = g(c, x, i, n, e[r + 5], 12, 1200080426), n = g(n, c, x, i, e[r + 6], 17, -1473231341), i = g(i, n, c, x, e[r + 7], 22, -45705983), x = g(x, i, n, c, e[r + 8], 7, 1770035416), c = g(c, x, i, n, e[r + 9], 12, -1958414417), n = g(n, c, x, i, e[r + 10], 17, -42063), i = g(i, n, c, x, e[r + 11], 22, -1990404162), x = g(x, i, n, c, e[r + 12], 7, 1804603682), c = g(c, x, i, n, e[r + 13], 12, -40341101), n = g(n, c, x, i, e[r + 14], 17, -1502002290), x = w(x, i = g(i, n, c, x, e[r + 15], 22, 1236535329), n, c, e[r + 1], 5, -165796510), c = w(c, x, i, n, e[r + 6], 9, -1069501632), n = w(n, c, x, i, e[r + 11], 14, 643717713), i = w(i, n, c, x, e[r + 0], 20, -373897302), x = w(x, i, n, c, e[r + 5], 5, -701558691), c = w(c, x, i, n, e[r + 10], 9, 38016083), n = w(n, c, x, i, e[r + 15], 14, -660478335), i = w(i, n, c, x, e[r + 4], 20, -405537848), x = w(x, i, n, c, e[r + 9], 5, 568446438), c = w(c, x, i, n, e[r + 14], 9, -1019803690), n = w(n, c, x, i, e[r + 3], 14, -187363961), i = w(i, n, c, x, e[r + 8], 20, 1163531501), x = w(x, i, n, c, e[r + 13], 5, -1444681467), c = w(c, x, i, n, e[r + 2], 9, -51403784), n = w(n, c, x, i, e[r + 7], 14, 1735328473), x = y(x, i = w(i, n, c, x, e[r + 12], 20, -1926607734), n, c, e[r + 5], 4, -378558), c = y(c, x, i, n, e[r + 8], 11, -2022574463), n = y(n, c, x, i, e[r + 11], 16, 1839030562), i = y(i, n, c, x, e[r + 14], 23, -35309556), x = y(x, i, n, c, e[r + 1], 4, -1530992060), c = y(c, x, i, n, e[r + 4], 11, 1272893353), n = y(n, c, x, i, e[r + 7], 16, -155497632), i = y(i, n, c, x, e[r + 10], 23, -1094730640), x = y(x, i, n, c, e[r + 13], 4, 681279174), c = y(c, x, i, n, e[r + 0], 11, -358537222), n = y(n, c, x, i, e[r + 3], 16, -722521979), i = y(i, n, c, x, e[r + 6], 23, 76029189), x = y(x, i, n, c, e[r + 9], 4, -640364487), c = y(c, x, i, n, e[r + 12], 11, -421815835), n = y(n, c, x, i, e[r + 15], 16, 530742520), x = j(x, i = y(i, n, c, x, e[r + 2], 23, -995338651), n, c, e[r + 0], 6, -198630844), c = j(c, x, i, n, e[r + 7], 10, 1126891415), n = j(n, c, x, i, e[r + 14], 15, -1416354905), i = j(i, n, c, x, e[r + 5], 21, -57434055), x = j(x, i, n, c, e[r + 12], 6, 1700485571), c = j(c, x, i, n, e[r + 3], 10, -1894986606), n = j(n, c, x, i, e[r + 10], 15, -1051523), i = j(i, n, c, x, e[r + 1], 21, -2054922799), x = j(x, i, n, c, e[r + 8], 6, 1873313359), c = j(c, x, i, n, e[r + 15], 10, -30611744), n = j(n, c, x, i, e[r + 6], 15, -1560198380), i = j(i, n, c, x, e[r + 13], 21, 1309151649), x = j(x, i, n, c, e[r + 4], 6, -145523070), c = j(c, x, i, n, e[r + 11], 10, -1120210379), n = j(n, c, x, i, e[r + 2], 15, 718787259), i = j(i, n, c, x, e[r + 9], 21, -343485551), x = k(x, _), i = k(i, a), n = k(n, s), c = k(c, o);
    }
    return Array(x, i, n, c);
  }
  function f(e, t, x, i, n, c) {
    return k(function (e, t) {
      return e << t | e >>> 32 - t;
    }(k(k(t, e), k(i, c)), n), x);
  }
  function g(e, t, x, i, n, c, r) {
    return f(t & x | ~t & i, e, t, n, c, r);
  }
  function w(e, t, x, i, n, c, r) {
    return f(t & i | x & ~i, e, t, n, c, r);
  }
  function y(e, t, x, i, n, c, r) {
    return f(t ^ x ^ i, e, t, n, c, r);
  }
  function j(e, t, x, i, n, c, r) {
    return f(x ^ (t | ~i), e, t, n, c, r);
  }
  function k(e, t) {
    var x = (65535 & e) + (65535 & t);
    return (e >> 16) + (t >> 16) + (x >> 16) << 16 | 65535 & x;
  }
  r.loggerList = [], r.dependList = {
    sysinfo: 0,
    netType: 0
  }, r.isWxDataReady = !1, r.dataReady = function (e) {
    if (!r.isWxDataReady) {
      for (var t in r.dependList[e] = 1, r.dependList) if (!r.dependList[t]) return;
      r.isWxDataReady = !0;
      t = 0;
      for (var x = r.loggerList.length; t < x; t++) r.loggerList[t].ready();
      delete r.loggerList;
    }
  }, (r.pr = r.prototype).ready = function () {
    this.isReady = !0;
    for (var e = this.logCache.length, t = 0; t < e; t++) this.sendData.apply(this, this.logCache[t]);
  }, r.pr.sendData = function (e, t, x) {
    var i;
    (i = "pv" == t ? this.initPvData(x) : "cl" == t ? this.initClickData(x) : "cd" == t ? this.initShoppingData(x) : "od" == t ? this.initOrderData(x) : "sr" == t ? this.initPageUnloadData(x) : "ep" == t ? this.initExposureData(x) : x).tpc = e, i.report_ts = I() / 1e3, i.token = r.md5(i.report_ts + m.md5Salt), i.data[0].typ = t, this.request(i, "sr" == t || "cl" == t);
  }, r.pr.send = function (e, t, x) {
    this.isReady ? this.sendData.apply(this, arguments) : this.logCache.push(arguments);
  }, r.pr.request = function (e, t) {
    var x = !1;
    if (n({
      url: m.addr() + "?std=" + e.std,
      data: e,
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function success(e) {
        x = !0;
      }
    }), t) for (var i = I() + 100; I() < i || x;);
  }, r.pr.exports = function () {
    var c = this;
    return {
      set: function set(e) {
        c.setData(e);
      },
      pv: function pv(e) {
        c.lastPvTime && I() - c.lastPvTime < 100 || (c.lastPvTime = I(), c.env[O] || (c.setupPageview(), c.env[O] = !0), c.send("wx_app.000000", "pv", e), c.env[O] = !1);
      },
      click: function click(e) {
        c.send("wx_app.000001", "cl", e);
      },
      exposure: function exposure(e) {
        c.send("wx_app.000005", "ep", e);
      },
      autoClick: function autoClick(e) {
        var t,
          x = e.target.dataset,
          i = e.currentTarget.dataset;
        if (x && x.eid ? t = x : i && i.eid && (t = i), t) {
          var n = {
            eid: t.eid,
            elevel: t.elevel,
            eparam: t.eparam,
            pname: t.pname,
            pparam: t.pparam,
            target: t.target,
            event: e
          };
          c.send("wx_app.000001", "cl", n);
        }
      },
      addToCart: function addToCart(e) {
        c.send("wx_app.000002", "cd", e);
      },
      order: function order(e) {
        c.send("wx_app.000003", "od", e);
      },
      pageUnload: function pageUnload(e) {
        c.send("wx_app.000004", "sr", e);
      },
      getSeries: function getSeries() {
        return c.env[O] || (c.setupPageview(), c.env[O] = !0), JSON.stringify(c.getSeriesData());
      },
      urlAddSeries: function urlAddSeries(e) {
        var t = (e || "").indexOf("#"),
          x = "wxappSeries=" + encodeURIComponent(this.getSeries());
        return -1 < t ? t === e.length - 1 ? e + x : e + "&" + x : e + "#" + x;
      },
      setMParam: function setMParam(e) {
        return c.setMParam(e);
      },
      getJda: function getJda() {
        return v(m.jdaKey);
      },
      getJdv: function getJdv() {
        return v(m.jdvKey);
      },
      getStorage: function getStorage(e) {
        return v(e);
      },
      setStorage: function setStorage(e, t) {
        return l(e, t);
      },
      setJdv: function setJdv(e) {
        return e && 5 === e.split("|").length && l(m.jdvKey, e + "|" + I());
      }
    };
  }, c = 0, r.md5 = _;
  function D() {
    return I() + "" + parseInt(2147483647 * Math.random());
  }
  function C(e) {
    return "[object Object]" == {}.toString.call(e);
  }
  function S(e, t) {
    if (C(e) && C(t)) for (var x in t) e[x] = t[x];
  }
  function q(e) {
    var t = [];
    if (C(e)) for (var x in e) "m_param" !== x && t.push(x + "=" + e[x]);
    return t.join("&");
  }
  var I = function I() {
      return new Date().getTime();
    },
    z = 0,
    b = z++,
    P = z++,
    R = z++,
    T = z++,
    K = z++,
    A = z++,
    L = z++,
    J = z++,
    U = z++,
    O = z++,
    E = z++,
    M = z++,
    W = z++,
    N = z++,
    X = z++,
    F = z++,
    Y = z++,
    $ = z++,
    B = z++,
    H = z++,
    Q = z++,
    V = z++,
    G = z++,
    Z = z++,
    ee = z++,
    te = z++,
    xe = z++,
    ie = z++,
    ne = z++,
    ce = z++;
  r.pr.getData = function (e) {
    for (var t = {}, x = 0, i = e.length; x < i; x++) {
      var n = e[x];
      t[n[0]] = this.env[n[1]] || "";
    }
    return t;
  };
  var re,
    _e = null;
  r.pr.setupPageview = function () {
    var e = this.env,
      t = I(),
      x = parseInt(t / 1e3),
      i = function (e) {
        if (C(e)) for (var t in e) return !1;
        return !0;
      }(e[N]),
      n = v(m.jdaKey),
      c = v(m.jddKey),
      r = v(m.jdvKey);
    if (!e[M] || i) try {
      var _ = getCurrentPages(),
        a = _[_.length - 1];
      if (e[M] = e[M] || a.route || a.__route__ || "", i) {
        var s = C(a.options) ? a.options : {};
        e[W] = q(s), e[N] = s, this.setMParam(s.m_param);
      }
    } catch (e) {}
    e[U] = !1, function (e, t, x) {
      var i = (e || "").split(".");
      1 < i.length ? x[U] = x[U] || 1 * i[1] + m.sessionTime < t : x[U] = !0;
    }(c, x, e);
    var o = function (e, t, x) {
        var i = (e || "").split("|"),
          n = "",
          c = "",
          r = "",
          _ = "",
          a = !0;
        6 <= i.length && t - i[5] <= m.jdvTimeMS && (n = i[1], c = i[2], r = i[3], _ = i[4], a = !1);
        var s = x[N],
          o = [];
        if (_e && h[_e]) {
          var d = h[_e];
          o[0] = d[0], o[1] = encodeURIComponent(d[1]), o[2] = encodeURIComponent(d[2]) || "none", o[3] = encodeURIComponent(d[3]) || "-", _e = null;
        }
        s && s.utm_source && (o[0] = encodeURIComponent(s.utm_source), o[1] = encodeURIComponent(s.utm_campaign || "") || c, o[2] = encodeURIComponent(s.utm_medium || "") || r, o[3] = encodeURIComponent(s.utm_term || "") || _, _ = o[3], a = !0);
        var p = !1;
        0 < o.length && "direct" != o[0] ? p = (o[0] !== n || o[1] !== c || o[2] !== r) && "referral" !== o[2] : 0 < o.length && "direct" == o[0] && ("direct" === n || !n) && (p = o[1] !== c || o[2] !== r || o[3] !== _);
        var u = "";
        return p && (n = o[0] || n, c = o[1] || c, r = o[2] || r, _ = o[3] || _), (a || p) && (u = [1, n || "direct", c || "-", r || "none", _ || "-", t].join("|")), x[U] = x[U] || p, u;
      }(r, t, e),
      d = function (e, t, x) {
        var i = (e || "").split("."),
          n = 1;
        1 < i.length ? (x[U] = x[U] || 1 * i[1] + m.sessionTime < t, n = (x[U] ? 1 : 1 * i[0] + 1) || 1) : x[U] = !0, x[A] = n;
      }(c, x, e),
      p = function (e, t, x) {
        var i,
          n,
          c,
          r,
          _ = (e || "").split("."),
          a = 1,
          s = 1;
        s = 5 < _.length ? (a = _[0] || a, i = _[1] || D(), n = _[2] || t, x[U] ? (c = _[4] || t, r = t, 1 * _[5] + 1 || 1) : (c = _[3] || t, r = _[4] || t, 1 * _[5] || 1)) : (i = D(), n = c = r = t, 1), [x[ne] = a, x[P] = i, x[R] = n, x[T] = c, x[K] = r, x[L] = s].join(".");
      }(n, x, e);
    !function (e) {
      if (e[ce] && e[ce].pv_sid && e[ce].pv_seq) {
        var t = 1 * e[ce].pv_sid,
          x = 1 * e[ce].pv_seq;
        99999999 < t || (t > e[L] || t == e[L] && x >= e[A]) && (e[L] = t, e[A] = 1 + x);
      }
    }(e), o && l(m.jdvKey, o), d = [e[A], x].join("."), p = [e[ne], e[P], e[R], e[T], e[K], e[L]].join("."), l(m.jddKey, d), l(m.jdaKey, p);
    var u = function (e, t, x) {
      var i = x[N],
        n = "",
        c = "";
      if (i && i.customerinfo) n = i.customerinfo, c = t;else {
        var r = e instanceof Array ? e : [];
        2 == r.length && t - r[1] < m.customerInfoTime && (n = r[0], c = r[1]);
      }
      return (x[ee] = n) ? [n, c] : [];
    }(v(m.customerInfoKey), x, e);
    if (l(m.customerInfoKey, u), e[J] = o || r, function (e) {
      var t = v("jdwcx") || v("jdzdm");
      t && (t.unionid && (e[G] = t.unionid), t.wxversion && (e[Z] = t.wxversion));
    }(this.env), e[U]) e[$] = "", e[B] = "";else {
      var f = v(m.referKey);
      e[$] = f[0], e[B] = f[1];
    }
    l(m.referKey, [e[M], e[W]]);
  }, r.pr.initPvData = function (e) {
    this.pageLoadTime = I(), this.maxClickDeep = 0, e = e || {};
    var t = this.baseEnv(),
      x = [["sku", te], ["shp", xe], ["tit", E], ["ldt", ie]],
      i = this.getData(x);
    return i.page_id = e.pageId || this.env[X] || "", i.pname = e.pname || this.env[F] || this.env[M] || "", i.pparam = e.pparam || this.env[Y] || this.env[W] || "", S(t.data[0], i), S(t.data[0].ext, e.ext), t;
  }, r.pr.initClickData = function (e) {
    var t = this.baseEnv(),
      x = t.data[0];
    if (x.eid = e.eid || "", x.eparam = e.eparam || "", x.elevel = e.elevel || "", x.page_id = e.pageId || this.env[X] || "", x.pname = e.pname || this.env[F] || this.env[M] || "", x.pparam = e.pparam || this.env[Y] || this.env[W] || "", x.tar = e.target || "", x.x = 0, x.y = 0, function (e) {
      return !!(C(e) && e.type && e.target);
    }(e.event)) {
      var i = e.event,
        n = i.touches;
      if ((!n || n.length < 1) && (n = i.changedTouches), n && 0 < n.length) {
        x.x = parseInt(n[0].pageX);
        var c = parseInt(n[0].pageY);
        (x.y = c) > this.maxClickDeep && (this.maxClickDeep = c);
      }
    }
    return S(x.ext, e.ext), t;
  }, r.pr.initExposureData = r.pr.initClickData, r.pr.initShoppingData = function (e) {
    var t = this.baseEnv(),
      x = t.data[0];
    return x.eid = e.eid || "", x.eparam = e.eparam || "", x.elevel = e.elevel || "", x.page_id = e.pageId || this.env[X] || "", x.pname = e.pname || this.env[F] || this.env[M] || "", x.pparam = e.pparam || this.env[Y] || this.env[W] || "", x.sku_list = e.shoppingList ? JSON.stringify(e.shoppingList) : "", S(x.ext, e.ext), t;
  }, r.pr.initOrderData = function (e) {
    var t = this.baseEnv(),
      x = t.data[0];
    return x.eid = e.eid || "", x.eparam = e.eparam || "", x.elevel = e.elevel || "", x.page_id = e.pageId || this.env[X] || "", x.pname = e.pname || this.env[F] || this.env[M] || "", x.pparam = e.pparam || this.env[Y] || this.env[W] || "", x.sku_list = e.orderList ? JSON.stringify(e.orderList) : "", x.order_total_fee = e.total || 0, x.sale_ord_id = e.orderid || "", S(x.ext, e.ext), t;
  }, r.pr.initPageUnloadData = function (e) {
    var t = ((I() - this.pageLoadTime) / 1e3).toFixed(3),
      x = this.baseEnv(),
      i = x.data[0];
    return e = e || {}, i.page_id = e.pageId || this.env[X] || "", i.pname = e.pname || this.env[F] || this.env[M] || "", i.pparam = e.pparam || this.env[Y] || this.env[W] || "", i.alive_seconds = t, i.click_deep = this.maxClickDeep, S(i.ext, e.ext), x;
  }, re = r.wxDat = {}, e({
    success: function success(e) {
      e && (re.dvc = e.model, re.pixelRatio = (e.pixelRatio || "") + "", re.scr = parseInt(e.windowWidth) + "x" + parseInt(e.windowHeight), re.lang = e.language, re.wxver = e.version, re.sdkver = e.SDKVersion || "");
    },
    complete: function complete() {
      r.dataReady("sysinfo");
    }
  }), t({
    success: function success(e) {
      e && (re.net = e.networkType);
    },
    complete: function complete() {
      r.dataReady("netType");
    }
  }), r.pr.setData = function (e) {
    if (C(e)) {
      var t = {
        account: [H],
        siteId: [b],
        skuid: [te],
        shopid: [xe],
        title: [E],
        loadtime: [ie],
        url: [M],
        urlParam: [W, q],
        pageId: [X],
        pname: [F],
        pparam: [Y],
        uuid: [P],
        appid: [Q],
        openid: [V],
        unionid: [G]
      };
      for (var x in e) {
        var i = t[x];
        i ? this.env[i[0]] = i[1] ? i[1](e[x]) : e[x] : this.ext[x] = e[x];
      }
      var n = C(e.urlParam) ? e.urlParam : {};
      this.env[N] = n, this.setMParam(n.m_param), this.env[Q] || (this.env[Q] = v("appid"));
    }
  }, r.appDat = {}, r.setAppData = function (e) {
    for (var t in e) r.appDat[t] = e[t];
  }, r.scene = null, r.setScene = function (e) {
    _e = r.scene = e;
  }, r.pr.setMParam = function (e) {
    try {
      var t = JSON.parse(e);
      this.env[ce] = C(t) ? t : {};
    } catch (e) {
      this.env[ce] = {};
    }
  }, r.pr.baseEnv = function () {
    var e = this.env,
      t = r.wxDat,
      x = {
        cli: "wx-app",
        std: e[b] || "JA2019_5112348",
        uuid: e[P] || "",
        scr: t.scr || "",
        dvc: t.dvc || "",
        lang: t.lang || "",
        appkey: e[Z] || "",
        appid: e[Q] || "",
        openid: e[V] || "",
        unionid: e[G] || "",
        gender: t.gender || "",
        city: t.city || "",
        province: t.province || "",
        country: t.country || "",
        wxver: t.wxver || "",
        data: []
      },
      i = [["ctp", M], ["par", W], ["ref", $], ["rpr", B], ["seq", A], ["vts", L], ["pin", H], ["fst", R], ["pst", T], ["vct", K]],
      n = this.getData(i);
    return n.jsver = "WX1.1.2", n.net = t.net || "", n.lat = t.lat || "", n.lon = t.lon || "", n.speed = t.speed || "", n.accuracy = t.accuracy || "", n.pixelRatio = t.pixelRatio || "", n.jdv = e[J] || "", n.customerInfo = e[ee] || "", n.unpl = v("unpl") || "", n.scene = r.scene || "", n.sdkver = t.sdkver || "", n.ext = {}, S(n.ext, this.ext), S(n.ext, r.appDat), x.data.push(n), x;
  }, r.pr.getSeriesData = function () {
    var e = this.env,
      t = {
        uuid: e[P] || "",
        std: e[b] || "WXAPP-JA2016-1",
        seq: e[A],
        vts: e[L]
      };
    return e[Z] && (t.appkey = e[Z]), e[Q] && (t.appid = e[Q]), t;
  }, r.initJda = function () {
    var e = v(m.jdaKey);
    if (!e) {
      var t = I();
      e = [1, D(), t, t, t, 0].join("."), l(m.jdaKey, e);
    }
    return e;
  }, module.exports = {
    init: function init() {
      return new r().exports();
    },
    usePlugin: function usePlugin(e) {
      if (e) try {
        x = requirePlugin(e);
      } catch (e) {}
    },
    setAppData: function setAppData(e) {
      r.setAppData(e);
    },
    setScene: function setScene(e) {
      r.setScene(e);
    }
  };
}(); 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wxa5bf5ee667d91626/components/ubb-feed/components/productItem/product-item.js';global.__wxRouteBegin = true; 	define("components/ubb-feed/components/productItem/product-item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

var _report = require("../../../../utils/report");
Component({
  properties: {
    // 这里定义了innerText属性，属性值可以在组件使用时指定
    feedData: {
      type: Object,
      value: {},
      observer: function observer(newVal, oldVal, changedPath) {
        // 减少多次重复渲染
        if (JSON.stringify(newVal) !== JSON.stringify(oldVal)) {
          this.setData({
            feedItem: newVal,
            feedDataDetail: newVal.feedDataDetail
          });
        }
      }
    },
    detailPath: {
      //用于自定义商详链接
      type: String,
      value: '/pages/gold/item/pages/detail/index',
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            productDetailPath: newVal
          });
        }
      }
    },
    unionPath: {
      //联盟中间页地址
      type: String,
      value: '',
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            unionMidPath: newVal
          });
        }
      }
    }
  },
  data: {
    // 这里是一些组件内部数据
    feedItem: {},
    //当前商品所有数据
    feedDataDetail: {},
    //商品相关信息
    ptag: '138567.90.22',
    //RD埋点
    productDetailPath: '/pages/gold/item/pages/detail/index',
    //商祥地址
    unionMidPath: '',
    //联盟中间页地址
    handleJumpToUrl: '' //点击商品卡片要跳转的地址：可能是普通商祥，也可能是联盟中间页
  },

  lifetimes: {
    //2.2.3版本之后
    attached: function attached() {
      // 在组件实例进入页面节点树时执行
      var _this$data$feedItem$f = this.data.feedItem.feedDataDetail,
        skuId = _this$data$feedItem$f.skuId,
        source = _this$data$feedItem$f.source,
        _this$data$feedItem$f2 = _this$data$feedItem$f.extInfo,
        _this$data$feedItem$f3 = _this$data$feedItem$f2 === void 0 ? {} : _this$data$feedItem$f2,
        unionSku = _this$data$feedItem$f3.unionSku;
      var _this$data = this.data,
        unionMidPath = _this$data.unionMidPath,
        productDetailPath = _this$data.productDetailPath;
      //todo:如果当前商品是联盟商品，且宿主小程序传入了联盟中间页地址，则获取spreadUrl跳转联盟中间页
      if (unionMidPath && source == 3 && unionSku && unionSku.clickUrl) {
        //todo:设置跳转地址，跳转至联盟中间页
        this.setData({
          handleJumpToUrl: "".concat(unionMidPath, "?spreadUrl=").concat(encodeURIComponent(unionSku.clickUrl))
        });
      } else {
        //设置跳转地址，跳转至普通商祥
        this.setData({
          handleJumpToUrl: "".concat(productDetailPath, "?sku=").concat(skuId, "&wareId=").concat(skuId)
        });
      }
    }
  },
  // 以下是旧式的定义方式，可以保持对 <2.2.3 版本基础库的兼容,此处attached的声明会被lifetimes字段中的声明覆盖
  attached: function attached() {
    // 在组件实例进入页面节点树时执行,此处attached的声明会被lifetimes字段中的声明覆盖
    var _this$data$feedItem$f4 = this.data.feedItem.feedDataDetail,
      skuId = _this$data$feedItem$f4.skuId,
      source = _this$data$feedItem$f4.source,
      _this$data$feedItem$f5 = _this$data$feedItem$f4.extInfo,
      _this$data$feedItem$f6 = _this$data$feedItem$f5 === void 0 ? {} : _this$data$feedItem$f5,
      unionSku = _this$data$feedItem$f6.unionSku;
    var _this$data2 = this.data,
      unionMidPath = _this$data2.unionMidPath,
      productDetailPath = _this$data2.productDetailPath;
    //todo:如果当前商品是联盟商品，且宿主小程序传入了联盟中间页地址，则获取spreadUrl跳转联盟中间页
    if (unionMidPath && source == 3 && unionSku && unionSku.clickUrl) {
      //todo:设置跳转地址，跳转至联盟中间页
      this.setData({
        handleJumpToUrl: "".concat(unionMidPath, "?spreadUrl=").concat(encodeURIComponent(unionSku.clickUrl))
      });
    } else {
      //设置跳转地址，跳转至普通商祥
      this.setData({
        handleJumpToUrl: "".concat(productDetailPath, "?sku=").concat(skuId, "&wareId=").concat(skuId)
      });
    }
  },
  methods: {
    /**
     * 点击商品卡片
     * @param e-Event
     */
    handleProductClick: function handleProductClick(e) {
      var item = this.data.feedItem;
      if (item) {
        var recomInfo = item.recomInfo,
          scene = item.scene,
          touchstoneExpids = item.touchstoneExpids,
          extInfo = item.feedDataDetail.extInfo;

        //子午线埋点上报
        var params = {
          ubb_feed_v2: {
            event_type: 1,
            //1：点击，2：曝光，
            recom_info: recomInfo,
            ext_info: {
              sceneId: scene
            }
          },
          touchstone_expids: touchstoneExpids
        };
        //
        //todo:点击eid--W_jdgwxcx_Home_NewManChannel_FeedProPic
        (0, _report.logClick)("PublicMessage_Feed_Card", JSON.stringify(params));

        //广告sku进行点击上报
        if (extInfo && extInfo.adSku) {
          var _extInfo$adSku = extInfo.adSku,
            client_exposal_url = _extInfo$adSku.client_exposal_url,
            client_click_url = _extInfo$adSku.client_click_url;

          //广告埋点上报,request上报
          // Req('',
          //   {}, 'GET', client_exposal_url).then(res => {
          // })
          //使用访问图片路径的方式上报也行
          wx.getImageInfo({
            src: client_click_url
          });
        }
        //自定义点击事件（埋点上报）
        this.triggerEvent('clickfunc', item);
      }
    }
  }
}); 
 			}); 	require("components/ubb-feed/components/productItem/product-item.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/closeDialog/close-dialog.js';global.__wxRouteBegin = true; 	define("components/ubb-often-buy/components/closeDialog/close-dialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

var _request = require("../../../../utils/request");
var _report = require("../../../../utils/report");
Component({
  properties: {
    //常购清单场景ID
    biz: {
      type: String,
      value: '288',
      observer: function observer(newVal, oldVal, changedPath) {
        this.setData({
          businessId: newVal
        });
      }
    },
    //楼层数据
    floorData: {
      type: Object,
      value: {},
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            closeFloorData: newVal
          });
        }
      }
    },
    //弹窗提示文案
    tips: {
      type: Object,
      value: {},
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            dialogTips: newVal
          });
        }
      }
    }
  },
  data: {
    businessId: '',
    // 场景id
    closeFloorData: {},
    // 楼层数据
    dialogTips: [] // 弹窗提示文案
  },

  methods: {
    handleConfirm: function handleConfirm() {
      var data = {
        businessId: this.data.businessId,
        ext: {
          isClose: "1" // isClose为1，用户确认关闭
        }
      };

      // 调用查询接口通知关闭
      (0, _request.Req)('feedAlwaysBuyList', data, 'POST', 'ae080').then(function (res) {
        if ((res === null || res === void 0 ? void 0 : res.resultCode) === 0) {
          console.log('Successfully closed!');
        }
      }).catch(function (err) {
        console.log('Fail to close: ', err);
      });

      // 埋点上报所需参数
      var reportParams = {
        sceneId: this.data.businessId,
        // 场景ID
        closeType: 0,
        // 关闭类型 closeType：0-组件关闭，1-商品关闭 （本期不涉及商品关闭）
        skuId: "-100" // 当closeType=1 时 上传skuid，默认-100 （本期不涉及，传默认值）
      };

      //点击确认关闭上报
      (0, _report.logClick)("W_jdgwxcx_OrderList_freBuyFloorClose", JSON.stringify(reportParams));

      // 立即隐藏整个常购清单楼层
      this.triggerEvent('toHideFloor');

      // 接入方可调用自定义close事件，回调参数返回楼层信息
      this.triggerEvent('oftenbuyclosefunc', this.data.closeFloorData);
    },
    handleCancel: function handleCancel() {
      // 只关闭对话框
      this.triggerEvent('toHideDialog');
    }
  }
}); 
 			}); 	require("components/ubb-often-buy/components/closeDialog/close-dialog.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/productItem/product-item.js';global.__wxRouteBegin = true; 	define("components/ubb-often-buy/components/productItem/product-item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

var _request = require("../../../../utils/request");
var _report = require("../../../../utils/report");
Component({
  properties: {
    // 这里定义了innerText属性，属性值可以在组件使用时指定
    productItemData: {
      type: Object,
      value: {},
      observer: function observer(newVal, oldVal, changedPath) {
        // 减少多次重复渲染
        if (JSON.stringify(newVal) !== JSON.stringify(oldVal)) {
          //京东价格处理为数组
          if (newVal.priceInfo.jdPrice) {
            this.setData({
              jdPriceArr: newVal.priceInfo.jdPrice.toString().split('.')
            });
          }
          //长利益点转为数组
          if (newVal.promoTagDet) {
            var newPromoTagDetArr = [];
            for (var v in newVal.promoTagDet) {
              newPromoTagDetArr.push(newVal.promoTagDet[v]);
            }
            this.setData({
              promoTagDetArr: newPromoTagDetArr
            });
          }

          //短利益点转为数组
          if (newVal.promoTag) {
            var newPromoTagArr = [];
            for (var _v in newVal.promoTag) {
              newPromoTagArr.push(newVal.promoTag[_v]);
            }
            this.setData({
              promoTagArr: newPromoTagArr
            });
          }
          this.setData({
            productData: newVal
          });
        }
      }
    },
    floorData: {
      //楼层数据
      type: Object,
      value: {},
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            floorFullData: newVal
          });
        }
      }
    },
    detailPath: {
      //用于自定义商详链接
      type: String,
      value: '/pages/gold/item/pages/detail/index',
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            productDetailPath: newVal
          });
        }
      }
    },
    productListLen: {
      //商品数量
      type: Number,
      value: 0,
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            productNum: newVal
          });
        }
      }
    },
    reportManager: {
      type: Object,
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            reportManager: newVal
          });
        }
      }
    },
    //常购清单场景ID
    biz: {
      type: String,
      value: '288',
      observer: function observer(newVal, oldVal, changedPath) {
        this.setData({
          businessId: newVal
        });
      }
    }
  },
  data: {
    // 这里是一些组件内部数据
    productNum: 0,
    //商品数量
    businessId: '',
    //场景ID
    floorFullData: {},
    //楼层所有数据
    productData: {},
    //当前商品所有数据
    promoTagDetArr: [],
    //长利益点数组
    promoTagArr: [],
    //短利益点数组
    jdPriceArr: [],
    //京东价格以小数点拆分为数组
    productDetailPath: '/pages/gold/item/pages/detail/index',
    //商祥地址
    ptag: '139418.1.2',
    //跳转商祥时要携带的内部RD
    reportManager: undefined //RD上报
  },

  methods: {
    addCart: function addCart() {
      //template: 为1的时候表示返回的购物车数据是新结构，活动加车不需要传这个参数
      //locationid: 地址id，注意请用-隔开，例如19-1607-4773-0，没有地址id后台默认按照北京朝阳的地址加车
      //scene： 一般活动加车按照商详传2，0购物车页添加商品；1，订单确认页添加商品；2，商祥页添加商品（只是需要加车传2 ，需要返回数据为购物车全部数据的传入0）
      //commlist 各个商品描述以“$”分隔，每个商品描述如下：
      // itemid, ppitemid ,num, skuid, type, targetid, packid，各字段以“,”分隔；
      //1.itemid,如果是 suits 则为promotionId_skuid_skuid，其他单品(包括满赠满减中的单品)和赠品则为商品的skuid; 延保商品对应GetYb接口数据的platformId
      //2.shopid,有门店的商品传门店id，否则传""
      //3.num,商品数量
      //4.skuid,skuid
      //5.type,1：单品；4：套装4；16：赠品；加车延保商品如果其所属mainsku为单品就传8，其他(mfsuits,suits,mzsuits)传7
      //6.targetid,如果是满返满赠套装中商品（单品或赠品），填写满返满增的促销ID；否则填0
      //7.packid,加车主商品可以均传0

      var _this$data$productDat = this.data.productData,
        index = _this$data$productDat.index,
        sku = _this$data$productDat.sku,
        buyCount = _this$data$productDat.buyCount,
        recomInfo = _this$data$productDat.recomInfo;
      var _this$data = this.data,
        floorFullData = _this$data.floorFullData,
        businessId = _this$data.businessId,
        productData = _this$data.productData;
      //点击上报参数
      var reportParams = {
        skuid: sku,
        positionid: index,
        buyNum: buyCount,
        //"商品已购次数",
        ubb_feed_v2: {
          event_type: 1,
          //1：点击，2：曝光，
          recom_info: recomInfo,
          ext_info: {
            sceneId: businessId
          },
          touchstone_expids: floorFullData ? floorFullData.touchstone_expids : ''
        },
        touchstone_expids: floorFullData ? floorFullData.touchstone_expids : ''
      };

      //点击加入购物车，上报子午线
      (0, _report.logClick)("W_Jdgwxcx_cg_buttonClick", JSON.stringify(reportParams));

      //  RD埋点点击上报，2022年618后废弃
      if (this.data.reportManager) {
        var reportManager = this.data.reportManager;
        if (typeof reportManager.addPtag === 'function') {
          reportManager.addPtag('7129.1.129');
        }
      }
      var commlist = "".concat(sku, ",,1,").concat(sku, ",1,0,0");
      var params = {
        reg: 1,
        //建议传1，1 表示如果用户未绑定pin，则绑定一个默认生成pin；0表示不为用户自动绑定默认pin
        scene: 2,
        type: 0,
        // 操作类型，普通商品为0，添加(满赠套装中)赠品则为1，延保商品则为2，虚拟套装则为3，3C商品赠品选择为6，礼品购服务加车为7
        commlist: commlist,
        //一般活动加车取前面7位即可
        callback: '' //回调名称，jsonp调用的话必传
      };

      var getUrl = "https://wq.jd.com/deal/mshopcart/addCmdy?reg=1&scene=2&type=0&commlist=".concat(commlist);
      (0, _request.Req)('', {}, 'GET', '', getUrl).then(function (res) {
        var errId = res.errId;
        var tip = '';
        if (errId == '0') {
          tip = '添加成功,在购物车等你~';
        } else if (errId == '8968') {
          tip = '商品数量最大超过200';
        } else if (errId == '8706' || errId == '8969' || errId == '9044' || errId == '9038' || errId == '10001' || errId == '11001') {
          tip = res.errMsg || '网络走丢,请稍后重新加车~';
        } else {
          tip = '网络走丢,请稍后重新加车~';
        }
        wx.showToast({
          title: tip,
          icon: "none",
          duration: 2500
        });
      });

      //自定义点击购物车上报
      this.triggerEvent('cartclickfunc', productData);
    }
  }
}); 
 			}); 	require("components/ubb-often-buy/components/productItem/product-item.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/ubb-often-buy.js';global.__wxRouteBegin = true; 	define("components/ubb-often-buy/ubb-often-buy.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

var _objectSpread2 = require("../../@babel/runtime/helpers/objectSpread2");
var _defineProperty2 = require("../../@babel/runtime/helpers/defineProperty");
var _request = require("../../utils/request");
var _report = require("../../utils/report");
// plugin/components/ubb-feed.js

var query;
var _observers = []; //监听实例数组，长度一直都是小于等于20，保证页面性能
Component({
  properties: {
    //常购清单场景ID
    biz: {
      type: String,
      value: '288',
      observer: function observer(newVal, oldVal, changedPath) {
        this.setData({
          businessId: newVal
        });
      }
    },
    reportManager: {
      type: Object,
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            reportManager: newVal
          });
        }
      }
    },
    detailPath: {
      //用于自定义商详链接
      type: String,
      value: '/pages/gold/item/pages/detail/index',
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            productDetailPath: newVal
          });
        }
      }
    },
    webViewPath: {
      //用于自定义H5容器
      type: String,
      value: '/pages/h5/index?encode_url=',
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            webViewH5Path: newVal
          });
        }
      }
    }
  },
  data: {
    businessId: '288',
    //场景ID
    ptag: '139418.1.1',
    //跳转常购清单落地页需要携带的内部RD
    floorData: {
      bgLink: "https://storage.360buyimg.com/imgtools/d3ce92f287-7d67d590-4752-11ec-beba-01cc54c313fe.png",
      flag: false,
      rspDesc: "福利多多，快来补货~",
      title: "我的常购清单"
    },
    //常购清单楼层相关配置数据
    list: [],
    //通过接口获取的数组
    listLen: 0,
    //常购商品数量
    reportManager: undefined,
    //RD上报方法
    productDetailPath: '/pages/gold/item/pages/detail/index',
    //用于自定义商详链接
    webViewH5Path: '/pages/h5/index?encode_url=',
    //用于自定义H5容器
    showCloseDialog: false,
    //是否需要展示关闭弹窗
    isShow: true,
    // 标识是否展示，如果已点击关闭，则不展示
    dialogTips: '' // 弹窗内提示文案
  },

  lifetimes: {
    //2.2.3版本之后
    attached: function attached() {
      // 在组件实例进入页面节点树时执行
      (0, _report.setlog)('W_Jdgwxcx_OrderDetail');
      // 获取常购清单楼层数据
      this.getList();
    },
    detached: function detached() {
      // 在组件实例被从页面节点树移除时执行
    }
  },
  // 以下是旧式的定义方式，可以保持对 <2.2.3 版本基础库的兼容,此处attached的声明会被lifetimes字段中的声明覆盖
  attached: function attached() {
    // 在组件实例进入页面节点树时执行,此处attached的声明会被lifetimes字段中的声明覆盖
    (0, _report.setlog)('W_Jdgwxcx_OrderDetail');

    // 获取常购清单楼层数据
    this.getList();
  },
  detached: function detached() {
    // 在组件实例被从页面节点树移除时执行
  },
  methods: {
    //获取商品列表
    getList: function getList() {
      var _this = this;
      query = this.createSelectorQuery();
      this.setData({
        showLoading: true
      });
      // 获取信息流商品列表
      var data = {
        // lid: "1,72,55653,0",
        businessId: this.data.businessId
      };

      //请求信息流接口
      (0, _request.Req)('feedAlwaysBuyList', data, 'POST', 'ae080').then(function (res) {
        if (res.resultCode === 0 && res.wareList) {
          // 更新商品列表,常购清单地址
          var _this$data = _this.data,
            webViewH5Path = _this$data.webViewH5Path,
            businessId = _this$data.businessId,
            ptag = _this$data.ptag;
          //跳转常购清单要携带的值
          var skuType = encodeURIComponent(JSON.stringify(_defineProperty2({}, res.wareList[0].sku, res.wareList[0].skuType)));
          //diybuid=431&skuType={"71443698538":"1"} 431 是场景ID
          // skuType 是为了实现内外联动，置顶的skuID,71443698538  这个是skuID 。  后面的1  代表 常购商品，2 代表常购店铺商品
          var alwaysBuyUrl = encodeURIComponent("https://alwaysbuy-pro.pf.jd.com/home?ubb_ch=JG&diybuid=".concat(businessId, "&ct_ptag=").concat(ptag, "&skuType=").concat(skuType));
          _this.setData({
            list: res.wareList || [],
            listLen: res.wareList ? res.wareList.length : 0,
            floorData: _objectSpread2(_objectSpread2({}, _this.data.floorData), res),
            //如果接口有返回配置，使用接口返回，若无使用默认值
            h5Url: "".concat(webViewH5Path).concat(alwaysBuyUrl)
          }, function () {
            var arr = res.wareList;
            //添加曝光监听
            var _loop = function _loop(k) {
              if (k < 10) {
                query.select(".ubb-often-buy-item-".concat(arr[k].sku)).boundingClientRect();
                arr[k].index = k;
                query.exec(function (res) {
                  //给当前元素添加监听事件
                  _this.startObserver(arr[k]);
                });
              }
            };
            for (var k in arr) {
              _loop(k);
            }
          });
        }
      }).catch(function () {});
    },
    /**
     * 点击商品卡片
     * @param e-Event
     */
    handleProductClick: function handleProductClick(e) {
      var item = e.currentTarget.dataset.item;
      if (item) {
        //子午线埋点上报
        var index = item.index,
          sku = item.sku,
          buyCount = item.buyCount,
          recomInfo = item.recomInfo;
        var _this$data2 = this.data,
          floorData = _this$data2.floorData,
          businessId = _this$data2.businessId;
        var reportParams = {
          skuid: sku,
          positionid: index,
          buynum: buyCount,
          //"商品已购次数",
          ubb_feed_v2: {
            event_type: 1,
            //1：点击，2：曝光，
            recom_info: recomInfo,
            ext_info: {
              sceneId: businessId
            },
            touchstone_expids: floorData ? floorData.touchstone_expids : ''
          },
          touchstone_expids: floorData ? floorData.touchstone_expids : ''
        };

        //点击商品卡片上报子午线
        (0, _report.logClick)("W_Jdgwxcx_cg_detailClick", JSON.stringify(reportParams));

        //自定义点击事件上报
        this.triggerEvent('clickfunc', item);

        //  RD埋点点击上报，2022年618后废弃
        if (this.data.reportManager) {
          var reportManager = this.data.reportManager;
          if (typeof reportManager.addPtag === 'function') {
            reportManager.addPtag('7129.1.125');
          }
        }
      }
    },
    /**
     * 开始对当前商品卡片进行监听
     * @param currentP-当前商品数据
     */
    startObserver: function startObserver(currentP) {
      var _this2 = this;
      //更新监听数组。长度一直都是小于等于20，长度一直都是小于等于20，保证页面性能
      _observers[currentP.sku] = this.createIntersectionObserver({
        observeAll: true
      });
      _observers[currentP.sku]
      //还有80的距离到可视区域内
      .relativeToViewport({
        right: 20
      }).observe(".ubb-often-buy-item-".concat(currentP.sku), function (res) {
        //如果当前监听对卡片，和创建监听时的数据一致，进行曝光
        if (res.dataset.item.sku == currentP.sku) {
          //曝光露出的商品
          _this2.exposureSku(currentP);
        }
      });
    },
    /**
     * 曝光商品
     * @param item-当前要曝光的商品数据
     */
    exposureSku: function exposureSku(item) {
      //曝光，取消当前商品的监听事件
      _observers[item.sku].disconnect();
      var index = item.index,
        sku = item.sku,
        buyCount = item.buyCount,
        recomInfo = item.recomInfo;
      var _this$data3 = this.data,
        floorData = _this$data3.floorData,
        businessId = _this$data3.businessId;
      var reportParams = [{
        skuid: sku,
        positionid: index,
        buynum: buyCount,
        //"商品已购次数",
        ubb_feed_v2: {
          event_type: 2,
          //1：点击，2：曝光，
          recom_info: recomInfo,
          ext_info: {
            sceneId: businessId
          },
          touchstone_expids: floorData ? floorData.touchstone_expids : ''
        },
        touchstone_expids: floorData ? floorData.touchstone_expids : ''
      }];

      //商品卡片曝光上报
      (0, _report.exposure)('W_Jdgwxcx_cg_Expo', '', JSON.stringify(reportParams));

      //  RD埋点曝光上报，2022年618后废弃
      if (this.data.reportManager) {
        var reportManager = this.data.reportManager;
        if (typeof reportManager.addPtagExposure === 'function') {
          reportManager.addPtagExposure('7129.1.124');
        }
      }

      //自定义商品曝光事件上报
      this.triggerEvent('expofunc', item);
    },
    /**
     * 点击跳转落地页，
     */
    handleLandPage: function handleLandPage() {
      //  埋点上报
      var recomInfo = this.data.list[0].recomInfo;
      var _this$data4 = this.data,
        floorData = _this$data4.floorData,
        businessId = _this$data4.businessId;
      var reportParams = {
        ubb_feed_v2: {
          event_type: 1,
          //1：点击，2：曝光，
          recom_info: recomInfo,
          ext_info: {
            sceneId: businessId
          },
          touchstone_expids: floorData ? floorData.touchstone_expids : ''
        },
        touchstone_expids: floorData ? floorData.touchstone_expids : ''
      };

      //点击跳转落地页上报子午线
      (0, _report.logClick)("W_Jdgwxcx_cg_enterClick", JSON.stringify(reportParams));

      //  RD埋点点击上报，2022年618后废弃

      if (this.data.reportManager) {
        var reportManager = this.data.reportManager;
        if (typeof reportManager.addPtag === 'function') {
          reportManager.addPtag('7129.1.126');
        }
      }

      //自定义点击跳转落地页事件上报
      this.triggerEvent('oftenbuyclickfunc', floorData);
    },
    // 是否展示关闭弹窗
    handleShowCloseDialog: function handleShowCloseDialog() {
      var _this3 = this;
      var curStatus = this.data.showCloseDialog;
      // 当展示弹窗时，需要先调用一次接口，拿到弹框配置文案
      if (!curStatus) {
        var data = {
          businessId: this.data.businessId,
          ext: {
            isClose: "0" // isClose为0，正常展示，返回弹窗文案
          }
        };

        // 请求查询接口，拿到文案提示
        (0, _request.Req)('feedAlwaysBuyList', data, 'POST', 'ae080').then(function (res) {
          if ((res === null || res === void 0 ? void 0 : res.resultCode) === 0) {
            // console.log('Successfully fetched tips!', res)
            if (res !== null && res !== void 0 && res.rspDesc) {
              // 按逗号分割字符串
              var tips = _this3.convertDialogTips(res.rspDesc);
              _this3.setData({
                dialogTips: tips,
                showCloseDialog: !curStatus
              });
            }
          }
        }).catch(function (err) {
          console.log('Fail to load dialog tips: ', err);
        });
      } else {
        //关闭弹窗时，直接设置状态
        this.setData({
          showCloseDialog: !curStatus
        });
      }
    },
    // 将后端下发配置文案按逗号分割，以便换行
    convertDialogTips: function convertDialogTips(str) {
      var tips = str.split('，');
      return tips.map(function (t, i) {
        if (i !== tips.length - 1) {
          t = t + '，';
        }
        return t;
      });
    },
    // 隐藏整个楼层
    handleHideFloor: function handleHideFloor() {
      this.setData({
        isShow: false
      });
    }
  }
}); 
 			}); 	require("components/ubb-often-buy/ubb-often-buy.js");
 		global.__wxRoute = '__plugin__/wxa5bf5ee667d91626/components/ubb-feed/ubb-feed';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wxa5bf5ee667d91626/components/ubb-feed/ubb-feed.js';	define("components/ubb-feed/ubb-feed.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
"use strict";

var _defineProperty2 = require("../../@babel/runtime/helpers/defineProperty");
var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _createForOfIteratorHelper2 = require("../../@babel/runtime/helpers/createForOfIteratorHelper");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var _request = require("../../utils/request");
var _utils = require("../../utils/utils");
var _report = require("../../utils/report");
// plugin/components/ubb-feed.js
/**
 * 信息流
 * num            Number    必传          默认：-        一个变化的值(页面触底后改变该值)
 * biz            Number    必传          默认：68        业务方申请的信息流场景ID
 * reportManager  Object    京购小程序必传  默认：-        该object包含了RD曝光、点击等所需方法，用于RD埋点上报，2022年6月18日之后废弃RD
 * detailPath      String    否          默认：/pages/gold/item/pages/detail/index  自供商详地址
 * expofunc        Function  否          默认：用增信息流默认曝光上报  用于自定义信息流曝光上报
 * clickfunc      Function  否          默认：用增信息流默认点击上报  用于自定义信息流点击上报
 */

var leftHeight = 0,
  rightHeight = 0; //分别定义左右两边的高度
var query;
var _observers = []; //监听实例数组，长度一直都是小于等于20，保证页面性能
Component({
  properties: {
    num: {
      // 检测到触底
      type: Number,
      value: 0,
      observer: function observer(newVal, oldVal) {
        var _this = this;
        //传入0,重置页面和信息流数据
        if (newVal == 0) {
          this.setData({
            hasNext: true,
            //是否有下一页
            pageNum: 1,
            //当前加载页码
            list: [],
            //通过接口获取的数组
            listLen: 0,
            //商品数量
            leftList: [],
            //左边商品数组
            rightList: [] //右边商品数组
          }, function () {
            _this.getList();
          });
        }
        //传入新的值，且新的值不为0，请求下一页
        if (newVal !== oldVal && newVal != 0) {
          //加载下一页
          this.getNextPage();
        }
      }
    },
    biz: {
      //信息流场景ID
      type: String,
      value: '64',
      observer: function observer(newVal, oldVal, changedPath) {
        this.setData({
          businessId: newVal
        });
      }
    },
    unionId: {
      //联盟推客ID
      type: String,
      value: '',
      observer: function observer(newVal, oldVal, changedPath) {
        this.setData({
          uId: newVal
        });
      }
    },
    reportManager: {
      //京购RD埋点上报库
      type: Object,
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            reportManager: newVal
          });
        }
      }
    },
    detailPath: {
      //用于自定义商详链接
      type: String,
      value: '/pages/gold/item/pages/detail/index',
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            productDetailPath: newVal
          });
        }
      }
    },
    unionPath: {
      //联盟中间页地址
      type: String,
      value: '',
      observer: function observer(newVal, oldVal, changedPath) {
        if (newVal != oldVal) {
          this.setData({
            unionMidPath: newVal
          });
        }
      }
    }
  },
  data: {
    businessId: '64',
    //场景ID
    uId: '',
    //联盟推客ID
    pageNum: 1,
    //当前加载页码
    list: [],
    //通过接口获取的数组
    listLen: 0,
    //商品数量
    hasNext: true,
    //是否有下一页
    leftList: [],
    //左边商品数组
    rightList: [],
    //右边商品数组
    showLoading: false,
    //是否展示底部loading
    reportManager: undefined,
    //RD上报方法
    productDetailPath: '/pages/gold/item/pages/detail/index',
    //商祥地址
    unionMidPath: '' //联盟中间页地址
  },

  lifetimes: {
    //2.2.3版本之后
    attached: function attached() {
      // 在组件实例进入页面节点树时执行
      (0, _report.setlog)('W_Jdgwxcx_OrderDetail');
      //获取商品列表
      this.getList();
    },
    detached: function detached() {
      // 在组件实例被从页面节点树移除时执行
      if (this._observer) this._observer.disconnect();
    }
  },
  // 以下是旧式的定义方式，可以保持对 <2.2.3 版本基础库的兼容,此处attached的声明会被lifetimes字段中的声明覆盖
  attached: function attached() {
    // 在组件实例进入页面节点树时执行,此处attached的声明会被lifetimes字段中的声明覆盖
    (0, _report.setlog)('W_Jdgwxcx_OrderDetail');
    //获取商品列表
    this.getList();
  },
  detached: function detached() {
    // 在组件实例被从页面节点树移除时执行
    if (this._observer) this._observer.disconnect();
  },
  methods: {
    //瀑布流布局
    waterfallFlow: function waterfallFlow() {
      var _this2 = this;
      return _asyncToGenerator2( /*#__PURE__*/_regeneratorRuntime2().mark(function _callee() {
        var _this2$data, list, leftList, rightList, _iterator, _step, item;
        return _regeneratorRuntime2().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              //在获取list后调用
              _this2.setData({
                showLoading: true
              });
              _this2$data = _this2.data, list = _this2$data.list, leftList = _this2$data.leftList, rightList = _this2$data.rightList;
              query = _this2.createSelectorQuery();
              _iterator = _createForOfIteratorHelper2(list);
              _context.prev = 4;
              _iterator.s();
            case 6:
              if ((_step = _iterator.n()).done) {
                _context.next = 13;
                break;
              }
              item = _step.value;
              //哪边高度小，就往哪边放商品
              leftHeight <= rightHeight ? leftList.push(item) : rightList.push(item); //判断两边高度，来觉得添加到那边
              //更新左右盒子高度
              _context.next = 11;
              return _this2.getBoxHeight(item);
            case 11:
              _context.next = 6;
              break;
            case 13:
              _context.next = 18;
              break;
            case 15:
              _context.prev = 15;
              _context.t0 = _context["catch"](4);
              _iterator.e(_context.t0);
            case 18:
              _context.prev = 18;
              _iterator.f();
              return _context.finish(18);
            case 21:
              //更新左右数据list
              _this2.setData({
                leftList: leftList,
                rightList: rightList,
                showLoading: false
              });
            case 22:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[4, 15, 18, 21]]);
      }))();
    },
    /**
     * 获取左右盒子的高度
     * @param item-当前商品数据
     * @returns {Promise<unknown>}
     */
    getBoxHeight: function getBoxHeight(item) {
      var _this3 = this;
      return new Promise(function (resolve, reject) {
        var _item$feedDataDetail = item.feedDataDetail,
          _item$feedDataDetail2 = _item$feedDataDetail === void 0 ? {} : _item$feedDataDetail,
          title = _item$feedDataDetail2.title,
          _item$feedDataDetail3 = _item$feedDataDetail2.tags,
          tags = _item$feedDataDetail3 === void 0 ? [] : _item$feedDataDetail3,
          subsidyPrice = _item$feedDataDetail2.subsidyPrice,
          reBeanTimes = _item$feedDataDetail2.reBeanTimes,
          deductionPrice = _item$feedDataDetail2.deductionPrice,
          _item$feedDataDetail4 = _item$feedDataDetail2.priceInfo,
          _item$feedDataDetail5 = _item$feedDataDetail4 === void 0 ? {} : _item$feedDataDetail4,
          jdPrice = _item$feedDataDetail5.jdPrice,
          identityPrice = _item$feedDataDetail5.identityPrice,
          handPrice = _item$feedDataDetail5.handPrice,
          _item$feedDataDetail6 = _item$feedDataDetail2.attrMap,
          attrMap = _item$feedDataDetail6 === void 0 ? {} : _item$feedDataDetail6,
          _item$feedDataDetail7 = _item$feedDataDetail2.attrMap,
          _item$feedDataDetail8 = _item$feedDataDetail7 === void 0 ? {} : _item$feedDataDetail7,
          _item$feedDataDetail9 = _item$feedDataDetail8.goodsLabel,
          _item$feedDataDetail10 = _item$feedDataDetail9 === void 0 ? {} : _item$feedDataDetail9,
          url = _item$feedDataDetail10.url,
          _item$feedDataDetail11 = _item$feedDataDetail8.title,
          _item$feedDataDetail12 = _item$feedDataDetail11 === void 0 ? {} : _item$feedDataDetail11,
          color = _item$feedDataDetail12.color;
        var imgHeight = 345; //商品图片高
        var titleHeight = title.length > 12 || url && title.length > 9 ? 74 : 37; //标题高
        var tagsHeight = tags.length > 0 ? 28 : 0; //标签高度
        var subsidyPriceHeight = subsidyPrice ? 30 : 0; //首购礼金高度、
        var priceHeight = jdPrice && !identityPrice ? 36 : 0; //价格高度
        var identityPriceHeight = identityPrice ? 32 : 0; //身份价高度
        var handPriceHeight = handPrice || deductionPrice ? 32 : 0; //预估到手价或者京豆抵后价
        var paddingBt = 20; //底部边距
        var reBeanTimesHeight = reBeanTimes ? 40 : 0; //返豆图片高度

        var cardHeight = imgHeight + titleHeight + tagsHeight + subsidyPriceHeight + priceHeight + identityPriceHeight + paddingBt + handPriceHeight + reBeanTimesHeight;

        //哪边商品多，高度一定高
        if (leftHeight <= rightHeight) {
          leftHeight = leftHeight + cardHeight; //获取左边列表的高度
        } else {
          rightHeight = rightHeight + cardHeight; //获取右边列表的高度
        }

        resolve();
        setTimeout(function () {
          //给当前元素添加监听事件
          _this3.startObserver(item);
        }, 100);
      });
    },
    //获取商品列表
    getList: function getList() {
      var _this4 = this;
      return _asyncToGenerator2( /*#__PURE__*/_regeneratorRuntime2().mark(function _callee2() {
        var data;
        return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              //展示页面底部的loading
              _this4.setData({
                showLoading: true
              });
              //如果没有下一页了，return
              if (_this4.data.hasNext) {
                _context2.next = 3;
                break;
              }
              return _context2.abrupt("return");
            case 3:
              // 获取信息流商品列表
              data = {
                mark: '0',
                // lid: "1,72,55653,0",
                // uuid: '869582042535143-483fe95495c3',
                pageNum: _this4.data.pageNum,
                productNum: 0,
                pageSize: '30',
                client: '1',
                //0-app,1-WX,3-QQ,4-m页
                businessId: _this4.data.businessId,
                ext: {
                  unionId: _this4.data.uId //联盟推客ID
                }
              }; //请求信息流接口

              (0, _request.Req)('feedFlowDisplayIndex', data, 'POST', '914ef').then(function (res) {
                _this4.setData({
                  showLoading: false
                });
                if (res.code === 0 && res.bizContent) {
                  var _res$bizContent = res.bizContent,
                    _res$bizContent$feedD = _res$bizContent.feedData,
                    feedData = _res$bizContent$feedD === void 0 ? [] : _res$bizContent$feedD,
                    hasNext = _res$bizContent.hasNext,
                    touchstone_expids = _res$bizContent.touchstone_expids;
                  var _this4$data = _this4.data,
                    leftList = _this4$data.leftList,
                    rightList = _this4$data.rightList;
                  if (feedData.length > 0) {
                    //给商品添加索引
                    for (var i = 0; i < feedData.length; i++) {
                      var keyName = 'list[' + i + ']';
                      //给商品添加索引
                      feedData[i].index = leftList.length + rightList.length + i;
                      feedData[i].touchstoneExpids = touchstone_expids;
                      //更新指定下标，性能优化
                      _this4.setData(_defineProperty2(_defineProperty2({}, keyName, feedData[i]), "listLen", feedData.length));
                    }

                    // 更新商品列表，以及是否有下一页
                    _this4.setData({
                      hasNext: hasNext //是否还有下一页
                    }, function () {
                      //分数据
                      _this4.waterfallFlow();
                    });
                  } else {
                    // 接口未返回数据
                    _this4.setData({
                      hasNext: hasNext //是否还有下一页
                    });
                  }
                }
              }).catch(function () {
                _this4.setData({
                  showLoading: false //隐藏底部loading
                });
              });
            case 5:
            case "end":
              return _context2.stop();
          }
        }, _callee2);
      }))();
    },
    //  获取下一页，频繁滑动，则每200毫秒请求一次
    getNextPage: (0, _utils.throttle)(function () {
      var _this5 = this;
      var _this$data = this.data,
        hasNext = _this$data.hasNext,
        leftList = _this$data.leftList,
        rightList = _this$data.rightList,
        pageNum = _this$data.pageNum,
        list = _this$data.list;
      if (hasNext && (leftList[leftList.length - 1] && leftList[leftList.length - 1].index == list[list.length - 1].index || rightList[rightList.length - 1] && rightList[rightList.length - 1].index == list[list.length - 1].index)) {
        //满足上述条件，表示最后一个卡片数据已处理完，更新下一页。为了避免下一页数据比当前页数据先返回这种情况
        this.setData({
          pageNum: pageNum + 1
        }, function () {
          //获取下一页数据
          _this5.getList();
        });
      }
    }, 200),
    /**
     * 开始对当前商品卡片进行监听
     * @param currentP-当前商品数据
     */
    startObserver: function startObserver(currentP) {
      var _this6 = this;
      //更新监听数组。长度一直都是小于等于20，长度一直都是小于等于20，保证页面性能
      _observers[currentP.feedId] = this.createIntersectionObserver({
        observeAll: true
      });
      _observers[currentP.feedId]
      //还有80的距离到可视区域内
      .relativeToViewport({
        bottom: 80
      }).observe(".ubb-feed-item-".concat(currentP.feedId), function (res) {
        //如果当前监听对卡片，和创建监听时的数据一致，进行曝光
        if (res.dataset.item.feedId == currentP.feedId) {
          //曝光露出的商品
          _this6.exposureSku(currentP);
        }
      });
    },
    /**
     * 曝光商品
     * @param item-当前要曝光的商品数据
     */
    exposureSku: function exposureSku(item) {
      //曝光，取消当前商品的监听事件
      _observers[item.feedId].disconnect();
      var recomInfo = item.recomInfo,
        scene = item.scene,
        touchstoneExpids = item.touchstoneExpids,
        extInfo = item.feedDataDetail.extInfo;

      //todo:曝光eid
      (0, _report.exposure)('PublicMessage_Feed_CardExpo', '', JSON.stringify([{
        ubb_feed_v2: {
          event_type: 2,
          //1：点击，2：曝光，
          recom_info: recomInfo,
          ext_info: {
            sceneId: scene
          }
        },
        touchstone_expids: touchstoneExpids
      }]));

      //广告sku进行曝光上报
      if (extInfo && extInfo.adSku) {
        var _extInfo$adSku = extInfo.adSku,
          client_exposal_url = _extInfo$adSku.client_exposal_url,
          client_click_url = _extInfo$adSku.client_click_url;

        //广告埋点上报,request上报
        // Req('',
        //   {}, 'GET', client_exposal_url).then(res => {
        // })
        //使用访问图片路径的方式上报也行
        wx.getImageInfo({
          src: client_exposal_url
        });
      }

      //自定义曝光事件（埋点上报）
      this.triggerEvent('expofunc', item);
    }
  }
}); 
 			}); 
	require("components/ubb-feed/ubb-feed.js");
 	
			;global.publishDomainComponents({"plugin://wxa5bf5ee667d91626/ubb-feed":"plugin-private://wxa5bf5ee667d91626/components/ubb-feed/ubb-feed","plugin://wxa5bf5ee667d91626/ubb-often-buy":"plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/ubb-often-buy","plugin://wxa5bf5ee667d91626/ubb-feed-page":"plugin-private://wxa5bf5ee667d91626/components/ubb-feed/ubb-feed",});
				module.exports = function() {
		return require('index.js')
	}
			});
	requirePlugin("plugin://wxa5bf5ee667d91626");
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84 || [];
__WXML_GLOBAL__.ops_set.$gwx84=z;
__WXML_GLOBAL__.ops_init.$gwx84=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx84();$gwx84_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_0 || [];
function gz$gwx84_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'347'])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_0=true;
var x=['./pages/ubb_often_buy/components/ubb_often_buy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_0_1()
var oB=_n('ubb-often-buy')
_rz(z,oB,'biz',0,e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ubb_often_buy/components/ubb_often_buy.wxml'] = [$gwx84_XC_0, './pages/ubb_often_buy/components/ubb_often_buy.wxml'];else __wxAppCode__['pages/ubb_often_buy/components/ubb_often_buy.wxml'] = $gwx84_XC_0( './pages/ubb_often_buy/components/ubb_often_buy.wxml' );
	;__wxRoute = "pages/ubb_often_buy/components/ubb_often_buy";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ubb_often_buy/components/ubb_often_buy.js";define("pages/ubb_often_buy/components/ubb_often_buy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("@base/cookie"),t=require("../../../bases/component"),n=requirePlugin("ubb-feed-plugin");new t.JDComponent({lifetimes:{attached:function(){n.setAuthentication({wq_auth_token:(0,e.get)("wq_auth_token"),wq_uin:(0,e.get)("wq_uin"),wq_skey:(0,e.get)("wq_skey")})}}});
},{isPage:false,isComponent:true,currentFile:'pages/ubb_often_buy/components/ubb_often_buy.js'});require("pages/ubb_often_buy/components/ubb_often_buy.js");