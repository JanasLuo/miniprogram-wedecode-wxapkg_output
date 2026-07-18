var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/bak1/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/bak2/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/bak3/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/cap/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/dache/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/finance/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/food/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/gnc/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/h5',{"usingComponents":{"mt-back":"../../../index/components/mt-back/back","weak-network":"../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/hotel/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/mtlm/mtlm',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/pages/community-transfer/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/pdc/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/play/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/pt/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/traffic-act/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});__wxCodeSpace__.addComponentStaticConfig('index/pages/h5/traffic/h5',{"usingComponents":{"mt-back":"../../../../index/components/mt-back/back","weak-network":"../../../../components/weak-network/index"}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13 || [];
__WXML_GLOBAL__.ops_set.$gwx13=z;
__WXML_GLOBAL__.ops_init.$gwx13=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx13();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("index/pages/h5/h5-common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/interopRequireWildcard").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.showReLoadPage=exports.loadDependentPackage=exports.createH5BaseObj=void 0;var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),s=r(require("../../../npm/@mtfe/mt-weapp-city/index.js")),i=require("../../../utils/util.js"),u=e(require("../../../utils/lx.js")),c=require("../../../utils/load-sub-package.js"),p=require("../../../account/index.js"),d=exports.showReLoadPage={showLoadError:function(){return null}},l=exports.loadDependentPackage=function(e,r,t,n){var a=new i.Defer;return(0,c.loadSubPackage)("promotion-h5").then((function(){var n=require("../../../promotion-h5/pages/h5/h5-common.js").getH5Base;Object.assign(r,n(e,{perf:o.perf,request:o.request,lx:u.default,accountSDK:p,citySDK:s})),t.resolve(),a.resolve("success")})).catch((function(){null==n||n.showLoadError(),a.resolve("error")})),a.promise};exports.createH5BaseObj=function(e,r,o,s){return l(s,e,r,d),{data:{canIUseWebView:!0},onLoad:function(u){var c=this;return a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(d.showLoadError=function(){"function"==typeof c.setData&&c.setData({isNetError:!0}),c.init=i.reLoadPage.bind(c,(function(){return l(s,e,r,d)}))},e.packageLoaded){t.next=4;break}return t.next=4,r.promise;case 4:"function"==typeof c.setData&&c.setData(n({},e.data)),(0,i.filterCommonH5Params)(e,o,c),e.onLoad&&e.onLoad.call(c,u);case 7:case"end":return t.stop()}}),a)})))()},onShow:function(){var n=this;return a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.packageLoaded){t.next=3;break}return t.next=3,r.promise;case 3:e.onShow&&e.onShow.call(n);case 4:case"end":return t.stop()}}),a)})))()},onHide:function(){var n=this;return a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.packageLoaded){t.next=3;break}return t.next=3,r.promise;case 3:e.onHide&&e.onHide.call(n);case 4:case"end":return t.stop()}}),a)})))()}}};
},{isPage:false,isComponent:false,currentFile:'index/pages/h5/h5-common.js'});$gwx13_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_0 || [];
function gz$gwx13_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_0=true;
var x=['./index/pages/h5/bak1/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
var oD=_n('mt-back')
_(xC,oD)
}
else if(_oz(z,2,e,s,gg)){xC.wxVkey=2
}
var fE=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,fE)
oB.wxXCkey=1
xC.wxXCkey=1
xC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/bak1/h5.wxml'] = [$gwx13_XC_0, './index/pages/h5/bak1/h5.wxml'];else __wxAppCode__['index/pages/h5/bak1/h5.wxml'] = $gwx13_XC_0( './index/pages/h5/bak1/h5.wxml' );
	;__wxRoute = "index/pages/h5/bak1/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/bak1/h5.js";define("index/pages/h5/bak1/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/util.js"),r=require("../h5-common.js"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,s=new e.Defer;i((0,r.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"bak1"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/bak1/h5.js'});require("index/pages/h5/bak1/h5.js");$gwx13_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_1 || [];
function gz$gwx13_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_1=true;
var x=['./index/pages/h5/bak2/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_1_1()
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(r,oH)
if(_oz(z,1,e,s,gg)){oH.wxVkey=1
var cI=_n('mt-back')
_(oH,cI)
}
else if(_oz(z,2,e,s,gg)){oH.wxVkey=2
}
var oJ=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,oJ)
hG.wxXCkey=1
oH.wxXCkey=1
oH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/bak2/h5.wxml'] = [$gwx13_XC_1, './index/pages/h5/bak2/h5.wxml'];else __wxAppCode__['index/pages/h5/bak2/h5.wxml'] = $gwx13_XC_1( './index/pages/h5/bak2/h5.wxml' );
	;__wxRoute = "index/pages/h5/bak2/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/bak2/h5.js";define("index/pages/h5/bak2/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/util.js"),r=require("../h5-common.js"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,s=new e.Defer;i((0,r.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"bak2"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/bak2/h5.js'});require("index/pages/h5/bak2/h5.js");$gwx13_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_2 || [];
function gz$gwx13_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_2=true;
var x=['./index/pages/h5/bak3/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_2_1()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(r,tM)
if(_oz(z,1,e,s,gg)){tM.wxVkey=1
var eN=_n('mt-back')
_(tM,eN)
}
else if(_oz(z,2,e,s,gg)){tM.wxVkey=2
}
var bO=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,bO)
aL.wxXCkey=1
tM.wxXCkey=1
tM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/bak3/h5.wxml'] = [$gwx13_XC_2, './index/pages/h5/bak3/h5.wxml'];else __wxAppCode__['index/pages/h5/bak3/h5.wxml'] = $gwx13_XC_2( './index/pages/h5/bak3/h5.wxml' );
	;__wxRoute = "index/pages/h5/bak3/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/bak3/h5.js";define("index/pages/h5/bak3/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/util.js"),r=require("../h5-common.js"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,s=new e.Defer;i((0,r.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"bak3"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/bak3/h5.js'});require("index/pages/h5/bak3/h5.js");$gwx13_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_3 || [];
function gz$gwx13_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_3=true;
var x=['./index/pages/h5/cap/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_3_1()
var xQ=_v()
_(r,xQ)
if(_oz(z,0,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(r,oR)
if(_oz(z,1,e,s,gg)){oR.wxVkey=1
var fS=_n('mt-back')
_(oR,fS)
}
else if(_oz(z,2,e,s,gg)){oR.wxVkey=2
}
var cT=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,cT)
xQ.wxXCkey=1
oR.wxXCkey=1
oR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/cap/h5.wxml'] = [$gwx13_XC_3, './index/pages/h5/cap/h5.wxml'];else __wxAppCode__['index/pages/h5/cap/h5.wxml'] = $gwx13_XC_3( './index/pages/h5/cap/h5.wxml' );
	;__wxRoute = "index/pages/h5/cap/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/cap/h5.js";define("index/pages/h5/cap/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/util.js"),r=require("../h5-common.js"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,s=new e.Defer;i((0,r.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"cap"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/cap/h5.js'});require("index/pages/h5/cap/h5.js");$gwx13_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_4 || [];
function gz$gwx13_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_4=true;
var x=['./index/pages/h5/dache/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_4_1()
var oV=_v()
_(r,oV)
if(_oz(z,0,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(r,cW)
if(_oz(z,1,e,s,gg)){cW.wxVkey=1
var oX=_n('mt-back')
_(cW,oX)
}
else if(_oz(z,2,e,s,gg)){cW.wxVkey=2
}
var lY=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,lY)
oV.wxXCkey=1
cW.wxXCkey=1
cW.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/dache/h5.wxml'] = [$gwx13_XC_4, './index/pages/h5/dache/h5.wxml'];else __wxAppCode__['index/pages/h5/dache/h5.wxml'] = $gwx13_XC_4( './index/pages/h5/dache/h5.wxml' );
	;__wxRoute = "index/pages/h5/dache/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/dache/h5.js";define("index/pages/h5/dache/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/util.js"),r=require("../h5-common.js"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,s=new e.Defer;i((0,r.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"dache"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/dache/h5.js'});require("index/pages/h5/dache/h5.js");$gwx13_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_5 || [];
function gz$gwx13_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_5=true;
var x=['./index/pages/h5/finance/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_5_1()
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(r,e2)
if(_oz(z,1,e,s,gg)){e2.wxVkey=1
var b3=_n('mt-back')
_(e2,b3)
}
else if(_oz(z,2,e,s,gg)){e2.wxVkey=2
}
var o4=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,o4)
t1.wxXCkey=1
e2.wxXCkey=1
e2.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/finance/h5.wxml'] = [$gwx13_XC_5, './index/pages/h5/finance/h5.wxml'];else __wxAppCode__['index/pages/h5/finance/h5.wxml'] = $gwx13_XC_5( './index/pages/h5/finance/h5.wxml' );
	;__wxRoute = "index/pages/h5/finance/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/finance/h5.js";define("index/pages/h5/finance/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),r=require("../../../../utils/util.js"),i=require("../h5-common.js"),s=new r.Defer;(0,e.perfPage)((0,i.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"finance"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/finance/h5.js'});require("index/pages/h5/finance/h5.js");$gwx13_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_6 || [];
function gz$gwx13_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_6=true;
var x=['./index/pages/h5/food/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_6_1()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(r,f7)
if(_oz(z,1,e,s,gg)){f7.wxVkey=1
var c8=_n('mt-back')
_(f7,c8)
}
else if(_oz(z,2,e,s,gg)){f7.wxVkey=2
}
var h9=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,h9)
o6.wxXCkey=1
f7.wxXCkey=1
f7.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/food/h5.wxml'] = [$gwx13_XC_6, './index/pages/h5/food/h5.wxml'];else __wxAppCode__['index/pages/h5/food/h5.wxml'] = $gwx13_XC_6( './index/pages/h5/food/h5.wxml' );
	;__wxRoute = "index/pages/h5/food/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/food/h5.js";define("index/pages/h5/food/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/util.js"),r=require("../h5-common.js"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,o=new e.Defer;i((0,r.createH5BaseObj)({},o,{onLoad:!0,onShow:!0,onHide:!0},"food"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/food/h5.js'});require("index/pages/h5/food/h5.js");$gwx13_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_7 || [];
function gz$gwx13_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_7=true;
var x=['./index/pages/h5/gnc/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_7_1()
var cAB=_v()
_(r,cAB)
if(_oz(z,0,e,s,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(r,oBB)
if(_oz(z,1,e,s,gg)){oBB.wxVkey=1
var lCB=_n('mt-back')
_(oBB,lCB)
}
else if(_oz(z,2,e,s,gg)){oBB.wxVkey=2
}
var aDB=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,aDB)
cAB.wxXCkey=1
oBB.wxXCkey=1
oBB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/gnc/h5.wxml'] = [$gwx13_XC_7, './index/pages/h5/gnc/h5.wxml'];else __wxAppCode__['index/pages/h5/gnc/h5.wxml'] = $gwx13_XC_7( './index/pages/h5/gnc/h5.wxml' );
	;__wxRoute = "index/pages/h5/gnc/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/gnc/h5.js";define("index/pages/h5/gnc/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/util.js"),r=require("../h5-common.js"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,s=new e.Defer;i((0,r.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"gnc"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/gnc/h5.js'});require("index/pages/h5/gnc/h5.js");$gwx13_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_8 || [];
function gz$gwx13_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_8=true;
var x=['./index/pages/h5/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_8_1()
var eFB=_v()
_(r,eFB)
if(_oz(z,0,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(r,bGB)
if(_oz(z,1,e,s,gg)){bGB.wxVkey=1
var oHB=_n('mt-back')
_(bGB,oHB)
}
else if(_oz(z,2,e,s,gg)){bGB.wxVkey=2
}
var xIB=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,xIB)
eFB.wxXCkey=1
bGB.wxXCkey=1
bGB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/h5.wxml'] = [$gwx13_XC_8, './index/pages/h5/h5.wxml'];else __wxAppCode__['index/pages/h5/h5.wxml'] = $gwx13_XC_8( './index/pages/h5/h5.wxml' );
	;__wxRoute = "index/pages/h5/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/h5.js";define("index/pages/h5/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../utils/util.js"),r=require("./h5-common.js"),i=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,s=new e.Defer;i((0,r.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"h5"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/h5.js'});require("index/pages/h5/h5.js");$gwx13_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_9 || [];
function gz$gwx13_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_9=true;
var x=['./index/pages/h5/hotel/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_9_1()
var fKB=_v()
_(r,fKB)
if(_oz(z,0,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(r,cLB)
if(_oz(z,1,e,s,gg)){cLB.wxVkey=1
var hMB=_n('mt-back')
_(cLB,hMB)
}
else if(_oz(z,2,e,s,gg)){cLB.wxVkey=2
}
var oNB=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,oNB)
fKB.wxXCkey=1
cLB.wxXCkey=1
cLB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/hotel/h5.wxml'] = [$gwx13_XC_9, './index/pages/h5/hotel/h5.wxml'];else __wxAppCode__['index/pages/h5/hotel/h5.wxml'] = $gwx13_XC_9( './index/pages/h5/hotel/h5.wxml' );
	;__wxRoute = "index/pages/h5/hotel/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/hotel/h5.js";define("index/pages/h5/hotel/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/util.js"),r=require("../h5-common.js"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,s=new e.Defer;i((0,r.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"hotel"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/hotel/h5.js'});require("index/pages/h5/hotel/h5.js");$gwx13_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_10 || [];
function gz$gwx13_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_10=true;
var x=['./index/pages/h5/mtlm/mtlm.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/mtlm/mtlm.wxml'] = [$gwx13_XC_10, './index/pages/h5/mtlm/mtlm.wxml'];else __wxAppCode__['index/pages/h5/mtlm/mtlm.wxml'] = $gwx13_XC_10( './index/pages/h5/mtlm/mtlm.wxml' );
	;__wxRoute = "index/pages/h5/mtlm/mtlm";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/mtlm/mtlm.js";define("index/pages/h5/mtlm/mtlm.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),t=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,n=require("../../../../utils/lx.js");t({data:{},onLoad:function(t){var a=t.mt,i=t.lm,o=t.container,r=t.uid;e.request({url:"https://runion.meituan.com/tracking/lm",data:{mt:a,lm:decodeURIComponent(i),container:o,uid:r},success:function(t){if(t.statusCode&&200===t.statusCode)if(t.data&&0===t.data.status){var a=t.data.data;a.mtlm||e.reLaunch({url:"/index/pages/mt/mt"});var i="";a&&(i=a.redirectNative||"/index/pages/h5/h5?weburl=".concat(encodeURIComponent(a.redirectWebview),"&f_userId=1&f_token=1&f_ci=1&f_pos=1"));var o=a.mtlm;n.setUTM({utm_term:o},!0),e.redirectTo({url:i,fail:function(){e.reLaunch({url:"/index/pages/mt/mt"})}})}else e.reLaunch({url:"/index/pages/mt/mt"});else e.reLaunch({url:"/index/pages/mt/mt"})}})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/mtlm/mtlm.js'});require("index/pages/h5/mtlm/mtlm.js");$gwx13_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_11 || [];
function gz$gwx13_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_11=true;
var x=['./index/pages/h5/pages/community-transfer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/pages/community-transfer/index.wxml'] = [$gwx13_XC_11, './index/pages/h5/pages/community-transfer/index.wxml'];else __wxAppCode__['index/pages/h5/pages/community-transfer/index.wxml'] = $gwx13_XC_11( './index/pages/h5/pages/community-transfer/index.wxml' );
	;__wxRoute = "index/pages/h5/pages/community-transfer/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/pages/community-transfer/index.js";define("index/pages/h5/pages/community-transfer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectWithoutProperties"),t=require("../../../../../@babel/runtime/helpers/objectSpread2"),n=["path"],r=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),o=require("../../../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../../../../npm/@analytics/wechat-sdk/lib/index.js"),c=require("../../../../../utils/util.js"),a=getApp();o({onLoad:function(e){return e=Object.keys(e).reduce((function(t,n){return t[n]=decodeURIComponent(e[n]),t}),{}),this.updateConfig(e).then((function(e){r.redirectTo({url:e})}))},updateConfig:function(e){var t=this;return a.login().then((function(){return t.getSceneConfig(e).then((function(e){return t.parseConfig(e)}))}))},getSceneConfig:function(e){return c.request("https://web.meituan.com/web/communitySend/getScene",{method:"POST",data:{sendId:e.scene,userId:"".concat(a.globalData.userId),token:a.globalData.token}}).then((function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=n&&n.data;if(0===r.code){var o=r.data,c=void 0===o?{}:o,a=c.scene,u=void 0===a?{}:a,d=c.lch;return d&&i.setLch(d),Object.assign(e,t({},u))}throw Error("request fail")}))},parseConfig:function(t){var r=t.path,o=e(t,n);delete o.scene;var i=Object.keys(o).reduce((function(e,t,n){return e+="".concat(0===n?"?":"&").concat(t,"=").concat(encodeURIComponent(o[t]))}),"");return"".concat(r).concat(i)}});
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/pages/community-transfer/index.js'});require("index/pages/h5/pages/community-transfer/index.js");$gwx13_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_12 || [];
function gz$gwx13_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_12=true;
var x=['./index/pages/h5/pdc/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_12_1()
var aRB=_v()
_(r,aRB)
if(_oz(z,0,e,s,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(r,tSB)
if(_oz(z,1,e,s,gg)){tSB.wxVkey=1
var eTB=_n('mt-back')
_(tSB,eTB)
}
else if(_oz(z,2,e,s,gg)){tSB.wxVkey=2
}
var bUB=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,bUB)
aRB.wxXCkey=1
tSB.wxXCkey=1
tSB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/pdc/h5.wxml'] = [$gwx13_XC_12, './index/pages/h5/pdc/h5.wxml'];else __wxAppCode__['index/pages/h5/pdc/h5.wxml'] = $gwx13_XC_12( './index/pages/h5/pdc/h5.wxml' );
	;__wxRoute = "index/pages/h5/pdc/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/pdc/h5.js";define("index/pages/h5/pdc/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js"),n=require("../../../../utils/util.js"),a=require("../h5-common.js"),r=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,c=require("../../../../utils/lx.js"),i=new n.Defer;r(e(e({},(0,a.createH5BaseObj)({},i,{onLoad:!0,onShow:!0,onHide:!0,onShareAppMessage:!0},"pdc")),{},{onShareAppMessage:function(e){if(this.shareParam)return this.shareParam;var n=this.guid();c.moduleClick("b_pdc_5quk1m73_mc",{custom:{share_uid:n,sharepagelink:e.webViewUrl}},{cid:"c_pdc_s9cstbg8",category:"pdc"});var a="";if("production"===t.config.env)a="pdc.dianping.com";else{var r=this.getSwimlane(e.webViewUrl);a="".concat(r?"".concat(r,"-sl-"):"","pdc.51ping.com")}var i=encodeURIComponent("https://".concat(a,"/merchants-settled/guide?mark=mt_fenxiang&share_uid=").concat(n));return{title:"上美团，免费管理店铺！",imageUrl:"https://p0.meituan.net/travelcube/c50d25343dee02644e6b13995bac906661255.png",path:"/index/pages/h5/pdc/h5?&f_userId=1&f_token=1&weburl=".concat(i)}},getSwimlane:function(e){var t=e.match(/^https?:\/\/([.\w-]+)-sl-/);return t?t[1]:""},guid:function(){var e=function(){return Math.floor(65536*(1+Math.random())).toString(16).substring(1)};return"".concat(e()).concat(e(),"-").concat(e(),"-").concat(e(),"-").concat(e(),"-").concat(e()).concat(e()).concat(e())}}));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/pdc/h5.js'});require("index/pages/h5/pdc/h5.js");$gwx13_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_13 || [];
function gz$gwx13_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_13=true;
var x=['./index/pages/h5/play/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_13_1()
var xWB=_v()
_(r,xWB)
if(_oz(z,0,e,s,gg)){xWB.wxVkey=1
}
var oXB=_v()
_(r,oXB)
if(_oz(z,1,e,s,gg)){oXB.wxVkey=1
var fYB=_n('mt-back')
_(oXB,fYB)
}
else if(_oz(z,2,e,s,gg)){oXB.wxVkey=2
}
var cZB=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,cZB)
xWB.wxXCkey=1
oXB.wxXCkey=1
oXB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/play/h5.wxml'] = [$gwx13_XC_13, './index/pages/h5/play/h5.wxml'];else __wxAppCode__['index/pages/h5/play/h5.wxml'] = $gwx13_XC_13( './index/pages/h5/play/h5.wxml' );
	;__wxRoute = "index/pages/h5/play/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/play/h5.js";define("index/pages/h5/play/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/util.js"),r=require("../h5-common.js"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,s=new e.Defer;i((0,r.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"play"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/play/h5.js'});require("index/pages/h5/play/h5.js");$gwx13_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_14 || [];
function gz$gwx13_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_14=true;
var x=['./index/pages/h5/pt/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_14_1()
var o2B=_v()
_(r,o2B)
if(_oz(z,0,e,s,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(r,c3B)
if(_oz(z,1,e,s,gg)){c3B.wxVkey=1
var o4B=_n('mt-back')
_(c3B,o4B)
}
else if(_oz(z,2,e,s,gg)){c3B.wxVkey=2
}
var l5B=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,l5B)
o2B.wxXCkey=1
c3B.wxXCkey=1
c3B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/pt/h5.wxml'] = [$gwx13_XC_14, './index/pages/h5/pt/h5.wxml'];else __wxAppCode__['index/pages/h5/pt/h5.wxml'] = $gwx13_XC_14( './index/pages/h5/pt/h5.wxml' );
	;__wxRoute = "index/pages/h5/pt/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/pt/h5.js";define("index/pages/h5/pt/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/util.js"),r=require("../h5-common.js"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,s=new e.Defer;i((0,r.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"pt"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/pt/h5.js'});require("index/pages/h5/pt/h5.js");$gwx13_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_15 || [];
function gz$gwx13_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_15=true;
var x=['./index/pages/h5/traffic-act/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var t7B=_v()
_(r,t7B)
if(_oz(z,0,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(r,e8B)
if(_oz(z,1,e,s,gg)){e8B.wxVkey=1
var b9B=_n('mt-back')
_(e8B,b9B)
}
else if(_oz(z,2,e,s,gg)){e8B.wxVkey=2
}
var o0B=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,o0B)
t7B.wxXCkey=1
e8B.wxXCkey=1
e8B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/traffic-act/h5.wxml'] = [$gwx13_XC_15, './index/pages/h5/traffic-act/h5.wxml'];else __wxAppCode__['index/pages/h5/traffic-act/h5.wxml'] = $gwx13_XC_15( './index/pages/h5/traffic-act/h5.wxml' );
	;__wxRoute = "index/pages/h5/traffic-act/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/traffic-act/h5.js";define("index/pages/h5/traffic-act/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),t=require("../../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../../../npm/@mtfe/mt-weapp-event/lib/index.js")),s=require("../../../../npm/@mtfe/mt-weapp-url/url.js"),l=require("../../../../utils/util.js"),u=require("../h5-common.js"),c=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),d=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,p=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js"),f={onLoad:!0,onShow:!0,onHide:!0,onShareAppMessage:!0,getMessage:!0,parseConfig:!0},h={},g=new l.Defer;d(o(o({},(0,u.createH5BaseObj)(h,g,f,"traffic-act")),{},{data:{url:"",_needFreshAfterShare:!1,_redirectUrlAfterShare:"",canIUseWebView:!0},listenBackCount:0,onLoad:function(e){var r=this;return n(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(u.showReLoadPage.showLoadError=function(){r.setData({isNetError:!0}),r.init=l.reLoadPage.bind(r,(function(){return(0,u.loadDependentPackage)("traffic-act",h,g,u.showReLoadPage)}))},h.packageLoaded){t.next=4;break}return t.next=4,g.promise;case 4:r.pageLoadStart=Date.now(),r.setData(o({},h.data)),(0,l.filterCommonH5Params)(h,f,r),h.onLoad&&h.onLoad.call(r,e),i.default.on("".concat(r.pageLoadStart),function(){var e=n(a().mark((function e(t){var n,i,s;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("switchPage res",t),null==t||!t.url){e.next=8;break}return r.setData({showWebview:!1}),i=o(o({},r.options),{},{weburl:null==t?void 0:t.url}),e.next=6,r.parseConfig(i);case 6:s=e.sent,r.setData({url:s,showWebview:!0});case 8:(null==t||null===(n=t.reOpenUrl)||void 0===n?void 0:n.length)>0&&setTimeout((function(){for(var e=0;e<(null==t?void 0:t.reOpenUrl.length);e++){var r=null==t?void 0:t.reOpenUrl[e];r&&r.url&&/^\/.*/.test(r.url)?c.navigateTo({url:r.url}):console.log("重新跳转的页面url格式错误")}}),500);case 9:case"end":return e.stop()}}),e)})));return function(r){return e.apply(this,arguments)}}());case 9:case"end":return t.stop()}}),t)})))()},onShow:function(){var e=this;return n(a().mark((function r(){var t,n,o,i;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(h.packageLoaded){r.next=3;break}return r.next=3,g.promise;case 3:h.onShow&&(console.log("我是自己的onShow",e.options),n=e,h.onShow.apply(n),e.data.url&&e.listenBackCount&&"1"===(null===(t=e.options)||void 0===t?void 0:t.f_listenBack)&&(o=e.data.url,i=e.addOrUpdateHashValue(o,"listenBackCount",e.listenBackCount),e.setData({url:i}),console.log("newUrl",e.data.url)),e.listenBackCount++);case 4:case"end":return r.stop()}}),r)})))()},addOrUpdateHashValue:function(e,r,a){for(var n=(0,s.urlParse)(e),o=n.hash.split("&"),i=[],l=!1,u=0;u<o.length;u++){var c=o[u].split("="),d=t(c,1)[0];d===r?(l=!0,i.push("".concat(d,"=").concat(a))):d&&i.push(o[u])}return l||i.push("".concat(r,"=").concat(a)),n.hash=i.join("&"),n.format()},parseConfig:function(e){var r;return null===(r=h.parseConfig)||void 0===r?void 0:r.apply(this,[e]).then((function(r){var t,a,n=(0,s.urlParse)(r),o="enable"===c.getStorageSync("debug");if(console.log("appmock mockMode:",p,o),0===(null==p||null===(t=p.config)||void 0===t?void 0:t.portmToken.indexOf("appmock"))&&Object.assign(n.query,{_trafficMock_:1}),o&&Object.assign(n.query,{vconsole:1}),"1"===(null==e?void 0:e.f_getStackInfo)){var i=(getCurrentPages()||[]).map((function(e){var r,t,a=(null==e||null===(r=e.options)||void 0===r?void 0:r.weburl)||"";return{route:null==e?void 0:e.route,weburl:a&&(null===(t=(0,s.urlParse)(a))||void 0===t?void 0:t.pathname)||"",containerIdTimeStamp:String(e.pageLoadStart||"")}}));Object.assign(n.query,{listContainers:JSON.stringify(i)})}return a=n.format(),console.log("最终打开的H5页面url",a),a}))},onShareAppMessage:function(e){var r=this,t=h.onShareAppMessage&&h.onShareAppMessage.call(this,e);return r.data._redirectUrlAfterShare&&r.data._needFreshAfterShare&&r.setData({_needFreshAfterShare:!1,showWebview:!1},(function(){setTimeout((function(){r.setData({url:r.data._redirectUrlAfterShare,showWebview:!0})}),300)})),t},getMessage:function(e){var t=e.detail.data;console.log("getMessage",t),h.getMessage&&h.getMessage.call(this,e);var a,n=r(t);try{for(n.s();!(a=n.n()).done;){var o=a.value;"share"===o.type&&o.data.redirectUrlAfterShare&&this.setData({_needFreshAfterShare:!0,_redirectUrlAfterShare:o.data.redirectUrlAfterShare}),"switch_page_with_h5_emit"===o.type&&o.data.miniProgramPageId&&(console.log("emit",i.default),i.default.emit("".concat(o.data.miniProgramPageId),null==o?void 0:o.data))}}catch(e){n.e(e)}finally{n.f()}if("function"==typeof this.getOpenerEventChannel){var s=this.getOpenerEventChannel();"function"==typeof s.emit&&s.emit("acceptDataFromOpenedPage",{type:"confirm",data:t})}},getWxUserInfo:function(){return Promise.resolve({})}}));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/traffic-act/h5.js'});require("index/pages/h5/traffic-act/h5.js");$gwx13_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_16 || [];
function gz$gwx13_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]],[[2,'!'],[[7],[3,'isNetError']]]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
Z([[7],[3,'needForm']])
Z([1,true])
Z([3,'init'])
Z([[7],[3,'isNetError']])
Z([3,'component'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_16=true;
var x=['./index/pages/h5/traffic/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_16_1()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(r,fCC)
if(_oz(z,1,e,s,gg)){fCC.wxVkey=1
var cDC=_n('mt-back')
_(fCC,cDC)
}
else if(_oz(z,2,e,s,gg)){fCC.wxVkey=2
}
var hEC=_mz(z,'weak-network',['autoRetry',3,'bind:retry',1,'isError',2,'mode',3],[],e,s,gg)
_(r,hEC)
oBC.wxXCkey=1
fCC.wxXCkey=1
fCC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/h5/traffic/h5.wxml'] = [$gwx13_XC_16, './index/pages/h5/traffic/h5.wxml'];else __wxAppCode__['index/pages/h5/traffic/h5.wxml'] = $gwx13_XC_16( './index/pages/h5/traffic/h5.wxml' );
	;__wxRoute = "index/pages/h5/traffic/h5";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/h5/traffic/h5.js";define("index/pages/h5/traffic/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/util.js"),r=require("../h5-common.js"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,s=new e.Defer;i((0,r.createH5BaseObj)({},s,{onLoad:!0,onShow:!0,onHide:!0},"traffic"));
},{isPage:true,isComponent:true,currentFile:'index/pages/h5/traffic/h5.js'});require("index/pages/h5/traffic/h5.js");